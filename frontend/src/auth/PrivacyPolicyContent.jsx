import { useEffect, useState } from "react";
import { POLICY, policyLanguage } from "./privacyPolicy";

// Shared between the in-app modal (PrivacyPolicyModal) and the standalone
// public page (legal/PrivacyPolicyPage) so the two never drift out of sync:
// App Store Connect links to the public page directly.
const MAIL = <a href="mailto:altem1309@gmail.com">altem1309@gmail.com</a>;

function withMail(text) {
  const [before, after] = text.split("MAIL");
  return after === undefined ? text : <>{before}{MAIL}{after}</>;
}

export default function PrivacyPolicyContent({ titleId, isPage = false }) {
  const [lang, setLang] = useState(() => policyLanguage(location.search, navigator.language));
  const policy = POLICY[lang];

  useEffect(() => {
    if (!isPage) return;
    document.documentElement.lang = lang;
    document.title = `${policy.title} | SELFiNDER`;
  }, [isPage, lang, policy]);

  return (
    <div lang={lang}>
      <p className="sf-kicker">Selfinder</p>
      <p className="privacyLanguages">
        {Object.entries(POLICY).map(([code, { name }]) => (
          <button key={code} type="button" lang={code} aria-pressed={code === lang} onClick={() => setLang(code)}>
            {name}
          </button>
        ))}
      </p>
      <h2 id={titleId} className="privacyModalTitle">{policy.title}</h2>
      <p className="privacyModalMeta">{withMail(policy.meta)}</p>

      <div className="privacyModalBody">
        {policy.sections.map(([heading, blocks]) => (
          <section key={heading}>
            <h3>{heading}</h3>
            {blocks.map((block, i) =>
              Array.isArray(block)
                ? <ul key={i}>{block.map((item) => <li key={item}>{withMail(item)}</li>)}</ul>
                : <p key={i}>{withMail(block)}</p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
