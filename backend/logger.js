import pino from "pino";
import { randomUUID } from "node:crypto";
import { pinoHttp } from "pino-http";

// What a log line may hold (2027-01-02). pino-http's own defaults write every
// request header and the caller's IP, which put 30-day sign-in tokens into
// Loki. So each part is listed here, and anything not listed isn't logged:
// no headers, no IP address, no request or reply bodies.
const requestFields = (req) => ({ id: req.id, method: req.method, url: String(req.url ?? "").split("?")[0] });
const responseFields = (res) => ({ statusCode: res.statusCode });

// An error's message can quote what someone wrote, or what the AI said back
// to them (a parser quotes the text it choked on, MongoDB the duplicate
// email). Its kind, codes and place in the code are enough to find a fault.
export function errorFields(err) {
  if (!err || typeof err !== "object") return { type: typeof err };
  return {
    type: err.name ?? err.constructor?.name ?? "Error",
    code: err.code ?? err.error?.error?.code ?? err.error?.code,
    status: err.status ?? err.statusCode,
    stack: String(err.stack ?? "").split("\n").filter((line) => /^\s+at /.test(line)).slice(0, 12).join("\n"),
  };
}

const serializers = { req: requestFields, res: responseFields, err: errorFields };

// Plain JSON to stdout in every environment — Promtail tails Docker's own
// JSON log driver (see monitoring/README.md), so pretty-printing here would
// just mean Loki indexes a harder-to-query blob instead of structured fields.
export const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  serializers,
});

export const httpLogger = pinoHttp({
  logger,
  serializers,
  // The fields above read the real request and error, not pino-http's copies.
  wrapSerializers: false,
  genReqId: (req, res) => {
    const existing = req.headers["x-request-id"];
    const id = typeof existing === "string" && /^[\w-]{1,64}$/.test(existing) ? existing : randomUUID();
    res.setHeader("x-request-id", id);
    return id;
  },
  customLogLevel: (req, res, err) => {
    if (err || res.statusCode >= 500) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },
  // Health checks and metrics scrapes happen every few seconds — logging
  // each one at "info" would drown out everything else in Loki.
  autoLogging: {
    ignore: (req) => req.url === "/api/health" || req.url === "/metrics",
  },
});
