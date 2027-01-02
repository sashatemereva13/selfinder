import "./DeleteAccountPage.css";

// A plain, public page at /delete-account — deliberately outside the app's
// EntryGate/router shell (see index.jsx), same pattern as PrivacyPolicyPage
// and SupportPage. Google Play's Data Safety form requires a URL users can
// use to request account/data deletion, shown directly on the store
// listing. Deletion itself is in the app (AccountSection.tsx); the website
// has no sign-in, so anyone without the app writes to us instead.
export default function DeleteAccountPage() {
  return (
    <div className="deleteAccountPage">
      <div className="deleteAccountPageCard">
        <h1>Delete your account</h1>
        <p>
          Selfinder is operated by Aleksandra Temereva. You can permanently
          delete your account and all associated data yourself, in the
          app, or ask us to do it for you.
        </p>

        <h2>In the app</h2>
        <ol>
          <li>Open Selfinder and go to <strong>Explore</strong></li>
          <li>Tap your name at the top, then scroll to <strong>Your data &amp; privacy</strong></li>
          <li>Tap <strong>Delete</strong></li>
          <li>Type your username to confirm, then tap <strong>Confirm delete</strong></li>
        </ol>

        <h2>What gets deleted</h2>
        <p>
          Deleting your account permanently removes your account record
          and everything kept in it: readings, conversations, Journeys,
          wishes, writing you chose to keep, and what your days held. This
          cannot be undone. Encrypted backups made before then are replaced
          within about two weeks.
        </p>

        <h2>No account, or can't open the app?</h2>
        <p>
          If you never created an account, no data is stored under your
          identity — Selfinder works without one, and readings taken
          without signing in are kept only on your own device. If you have
          an account but can't open the app to delete it
          yourself, email <a href="mailto:altem1309@gmail.com">altem1309@gmail.com</a>{" "}
          from the address on file (if you added one) or with your
          username, and we'll delete it for you.
        </p>
      </div>
    </div>
  );
}
