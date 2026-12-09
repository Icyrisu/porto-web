import React from 'react';
import { Award, Download, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { CERTIFICATES } from '../../content/certificates';
import { PROFILE } from '../../content/profile';
import { ModalPayload } from '../DetailModal';

interface CredentialsViewProps {
  onInspect: (payload: ModalPayload, trigger: HTMLButtonElement) => void;
}

export const CredentialsView: React.FC<CredentialsViewProps> = ({ onInspect }) => {
  return (
    <section
      className="view-panel content-view credentials-view"
      aria-labelledby="credentials-heading"
    >
      <div className="view-container">
        <div className="editorial-top-bar">
          <div>
            <span className="editorial-index">04 / CREDENTIALS &amp; CONTACT</span>
            <h2 id="credentials-heading" className="editorial-heading">
              Certificates &amp; Direct Contact
            </h2>
          </div>
          <a href={PROFILE.cvPath} className="btn-solid-ink" download>
            <Download size={16} aria-hidden="true" />
            <span>Download Full CV</span>
          </a>
        </div>

        <div className="credentials-split">
          {/* Left: Verified Certificates Gallery */}
          <div className="certs-column">
            <h3 className="sub-kicker">VERIFIED CERTIFICATES</h3>
            <div className="certs-stack">
              {CERTIFICATES.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  className="cert-row-card"
                  onClick={(e) =>
                    onInspect(
                      {
                        kicker: cert.kicker,
                        title: cert.title,
                        description: cert.description,
                        specs: cert.specs,
                        img: cert.img,
                        width: cert.width,
                        height: cert.height,
                        alt: cert.alt,
                        isCertificate: true,
                      },
                      e.currentTarget
                    )
                  }
                >
                  <span className="cert-thumb">
                    <img
                      src={cert.img}
                      alt={cert.alt}
                      width={cert.width}
                      height={cert.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="cert-meta">
                    <span className="cert-num">
                      <Award size={14} aria-hidden="true" />
                      <span>{cert.number} / {cert.issued}</span>
                    </span>
                    <span className="cert-name">{cert.title}</span>
                    <span className="cert-org">{cert.issuer}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Free-Standing Transparent 3D Low-Poly Character + Contact Links */}
          <aside className="contact-column" aria-label="Contact channels">
            <div className="contact-hero-free">
              <img
                src={PROFILE.characters.engineer}
                alt="3D low-poly character of Muhammad Kholish holding an IoT controller"
                width="520"
                height="720"
                loading="lazy"
                decoding="async"
                className="floating-lowpoly-engineer"
              />
              <div className="contact-copy-free">
                <h3>Let&apos;s Collaborate</h3>
                <p>
                  Open for industrial PLC/HMI automation engineering, ESP32/MQTT IoT prototypes, and hands-on technical workshops.
                </p>
              </div>
            </div>

            <div className="contact-channel-list">
              <a href={`mailto:${PROFILE.email}`} className="channel-link channel-primary">
                <Mail size={18} aria-hidden="true" />
                <span>
                  <strong>Email</strong>
                  <small>{PROFILE.email}</small>
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-link channel-cobalt"
              >
                <Linkedin size={18} aria-hidden="true" />
                <span>
                  <strong>LinkedIn</strong>
                  <small>/in/muhammad-kholish</small>
                </span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-link"
              >
                <Github size={18} aria-hidden="true" />
                <span>
                  <strong>GitHub</strong>
                  <small>@Icyrisu</small>
                </span>
              </a>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-link"
              >
                <Instagram size={18} aria-hidden="true" />
                <span>
                  <strong>Instagram</strong>
                  <small>@ri.su___</small>
                </span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
