import ReactDOM from "react-dom/client";
import PrivacyPolicyPage from "./PrivacyPolicyPage";
import TermsOfUsePage from "./TermsOfUsePage";
import SupportPage from "./SupportPage";
import DeleteAccountPage from "./DeleteAccountPage";
import "./legalPages.css";

// The pages the App Store and Google Play need at an address of their own.
// They sit beside the site, not in it: only the footer points here.
const PAGES = {
  "/privacy": ["Privacy Policy", PrivacyPolicyPage],
  "/terms": ["Terms of Use", TermsOfUsePage],
  "/support": ["Support", SupportPage],
  "/delete-account": ["Delete your account", DeleteAccountPage],
};

const [title, Page] = PAGES[location.pathname.replace(/\/+$/, "")];
document.title = `${title} | SELFiNDER`;

ReactDOM.createRoot(document.getElementById("legal")).render(
  <>
    <a className="legalHome" href="/">SELFiNDER</a>
    <Page />
  </>
);
