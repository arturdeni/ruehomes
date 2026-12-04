// src/pages/PrivacyPolicy.jsx
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import LegalModal from "../components/common/LegalModal";
import privacyPolicy from "../legal/privacyPolicy";

const PrivacyPolicy = () => {
  const { lang } = useLanguage();
  const policy = privacyPolicy[lang] || privacyPolicy.es;
  const [legalSection, setLegalSection] = useState(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${policy.title} | Rue Homes`;
    return () => {
      document.title = previousTitle;
    };
  }, [policy.title]);

  // «Política de Cookies» (data-legal) se abre en el modal legal
  const handleContentClick = (e) => {
    const link = e.target.closest("[data-legal]");
    if (!link) return;
    e.preventDefault();
    setLegalSection(link.dataset.legal);
  };
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animar el título
            if (titleRef.current) {
              setTimeout(() => {
                titleRef.current.style.opacity = "1";
                titleRef.current.style.transform = "translateY(0)";
              }, 200);
            }

            // Animar el contenido
            if (contentRef.current) {
              setTimeout(() => {
                contentRef.current.style.opacity = "1";
                contentRef.current.style.transform = "translateY(0)";
              }, 400);
            }

            observer.unobserve(entry.target);
          }
        });
      },
      // threshold 0: la sección es muy alta (texto legal largo) y en móvil nunca llegaría al 10 % visible
      { threshold: 0 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="privacy-policy-page">
      <section ref={sectionRef} className="privacy-policy-section">
        <div className="container">
          {/* Título */}
          <div ref={titleRef} className="privacy-policy-header">
            <h1 className="privacy-policy-main-title">{policy.title}</h1>
            <p className="privacy-policy-subtitle">{policy.lastUpdated}</p>
          </div>

          {/* Contenido (texto compartido con el modal del footer) */}
          <div
            ref={contentRef}
            className="privacy-policy-content"
            onClick={handleContentClick}
            dangerouslySetInnerHTML={{ __html: policy.content }}
          />
        </div>
      </section>

      <LegalModal
        isOpen={Boolean(legalSection)}
        onClose={() => setLegalSection(null)}
        section={legalSection}
        onSectionChange={setLegalSection}
      />

      <style jsx>{`
        .privacy-policy-page {
          min-height: 100vh;
        }

        .privacy-policy-section {
          min-height: 100vh;
          padding: 8rem 0 6rem;
          background: linear-gradient(
            180deg,
            var(--color-marble-lighter) 0%,
            var(--color-marble) 50%,
            var(--color-softdune-lighter) 100%
          );
        }

        .privacy-policy-header {
          text-align: center;
          margin-bottom: 4rem;
          opacity: 0;
          transform: translateY(40px);
          transition: all 1s cubic-bezier(0.25, 0.4, 0.25, 1);
        }

        .privacy-policy-main-title {
          font-family: var(--font-titles);
          font-size: 5rem;
          color: var(--color-rust);
          font-weight: 400;
          margin-bottom: 1.5rem;
          letter-spacing: -0.02em;
        }

        .privacy-policy-subtitle {
          font-family: var(--font-secondary);
          font-size: 1.125rem;
          color: var(--color-rust);
          font-weight: 300;
          line-height: 1.7;
          max-width: 600px;
          margin: 0 auto;
        }

        .privacy-policy-content {
          max-width: 900px;
          margin: 0 auto;
          background-color: rgba(255, 255, 255, 0.6);
          border-radius: var(--radius-lg);
          padding: 3rem;
          opacity: 0;
          transform: translateY(30px);
          transition: all 1s cubic-bezier(0.25, 0.4, 0.25, 1);
          backdrop-filter: blur(10px);
        }

        .privacy-policy-content h3 {
          font-family: var(--font-titles);
          font-size: 1.75rem;
          color: var(--color-rust);
          font-weight: 400;
          margin: 3rem 0 1rem;
          letter-spacing: -0.01em;
        }

        .privacy-policy-content h3:first-child {
          margin-top: 0;
        }

        .privacy-policy-content p,
        .privacy-policy-content ul,
        .privacy-policy-content .legal-table {
          font-family: var(--font-secondary);
          color: var(--color-rust);
        }

        .privacy-policy-content p {
          font-size: 1rem;
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .privacy-policy-content ul {
          font-size: 1rem;
          line-height: 1.8;
          list-style: disc;
          margin-left: 1.5rem;
          margin-bottom: 1rem;
        }

        .privacy-policy-content li {
          margin-bottom: 0.5rem;
        }

        .privacy-policy-content a {
          color: var(--color-rust);
          text-decoration: underline;
          overflow-wrap: anywhere;
          transition: color var(--transition-normal);
        }

        .privacy-policy-content a:hover {
          color: var(--color-rust-dark);
        }

        .privacy-policy-content .legal-table-wrap {
          margin-bottom: 1.25rem;
        }

        .privacy-policy-content .legal-table th,
        .privacy-policy-content .legal-table td {
          border-color: rgba(0, 0, 0, 0.1);
        }

        .privacy-policy-content .legal-table th {
          background-color: rgba(255, 255, 255, 0.5);
        }

        /* ===== RESPONSIVE DESIGN ===== */
        @media (max-width: 968px) {
          .privacy-policy-section {
            padding: 6rem 0 4rem;
          }

          .privacy-policy-main-title {
            font-size: 3.5rem;
          }

          .privacy-policy-subtitle {
            font-size: 1rem;
          }

          .privacy-policy-content {
            padding: 2.5rem;
          }

          .privacy-policy-content h3 {
            font-size: 1.5rem;
          }

          .privacy-policy-content p,
          .privacy-policy-content ul {
            font-size: 0.95rem;
          }
        }

        @media (max-width: 640px) {
          .privacy-policy-section {
            padding: 4rem 0 3rem;
          }

          .privacy-policy-header {
            margin-bottom: 3rem;
          }

          .privacy-policy-main-title {
            font-size: 2.8rem;
          }

          .privacy-policy-subtitle {
            font-size: 0.95rem;
          }

          .privacy-policy-content {
            padding: 2rem 1.5rem;
          }

          .privacy-policy-content h3 {
            font-size: 1.35rem;
            margin-top: 2rem;
          }

          .privacy-policy-content p,
          .privacy-policy-content ul {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PrivacyPolicy;
