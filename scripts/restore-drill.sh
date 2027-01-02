#!/usr/bin/env bash
# Proves the newest backup can really be restored (docs/backup-strategy.md).
# Runs on a Mac with Docker open: downloads the newest private backup,
# decrypts it, restores it into a throwaway MongoDB with no network, prints
# how many records each collection holds, and removes everything again. It
# never connects to the real database, and nothing decrypted touches disk.
#
#   scripts/restore-drill.sh
set -euo pipefail

REPO="${BACKUP_REPO:-sashatemereva13/selfinder-backups}"
NAME="selfinder-restore-drill-$$"
WORKDIR="$(mktemp -d)"
trap 'docker rm -fv "$NAME" >/dev/null 2>&1 || true; rm -rf "$WORKDIR"' EXIT

docker info >/dev/null 2>&1 || { echo "Docker isn't running. Open Docker Desktop, then try again." >&2; exit 1; }

# BACKUP_FILE tests a file already on this machine instead of downloading.
if [ -z "${BACKUP_FILE:-}" ]; then
  echo "Downloading the newest backup..."
  gh release download --repo "$REPO" --pattern '*.enc' --dir "$WORKDIR"
  BACKUP_FILE="$(ls "$WORKDIR"/*.enc)"
fi
echo "Backup: $(basename "$BACKUP_FILE")"

if [ -z "${MONGODB_BACKUP_PASSPHRASE:-}" ]; then
  read -rsp "Backup passphrase (stays hidden): " MONGODB_BACKUP_PASSPHRASE
  echo
fi
export MONGODB_BACKUP_PASSPHRASE
START=$(date +%s)

# 7, not 8: MongoDB 8 refuses to start on the Linux kernel inside Docker
# Desktop as of 2027-01 (SERVER-121912). Our data restores into either.
docker run -d --name "$NAME" --network none "${MONGO_IMAGE:-mongo:7}" >/dev/null
READY=
for _ in $(seq 1 60); do
  docker exec "$NAME" mongosh --quiet --eval 'db.runCommand({ping:1}).ok' >/dev/null 2>&1 && { READY=1; break; }
  sleep 1
done
if [ -z "$READY" ]; then
  echo "The throwaway database didn't start, so the backup wasn't tested:" >&2
  docker logs --tail 3 "$NAME" >&2
  exit 1
fi

if ! openssl enc -d -aes-256-cbc -pbkdf2 -in "$BACKUP_FILE" -pass env:MONGODB_BACKUP_PASSPHRASE 2>/dev/null \
  | docker exec -i "$NAME" mongorestore --archive --gzip --quiet --nsExclude 'admin.*' --nsExclude 'config.*'; then
  echo "RESTORE FAILED: wrong passphrase, or a damaged backup." >&2
  exit 1
fi

docker exec "$NAME" mongosh --quiet --eval '
  let total = 0;
  for (const { name } of db.adminCommand({ listDatabases: 1 }).databases) {
    if (["admin", "config", "local"].includes(name)) continue;
    print("Database " + name);
    const d = db.getSiblingDB(name);
    for (const c of d.getCollectionNames().sort()) {
      const n = d.getCollection(c).countDocuments();
      total += n;
      print("  " + c + ": " + n);
    }
  }
  if (!total) { print("RESTORE FAILED: nothing came back."); quit(1); }
'
echo "RESTORE WORKED in $(( $(date +%s) - START )) seconds. The throwaway copy is being deleted."
