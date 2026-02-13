import React from "react";
import "../App.css";
import footerImage from "../assets/mobemb.png";

function ContactSection({ emblemImage, email, socialLinks, partnerLogos }) {
  return (
    <div className="contact-section">
      <div className="contact-section-container">
        {/* Left Side Content */}
        <div className="contact-section-left">
          {/* GET IN TOUCH Section */}
          <div className="contact-item">
            <h2 className="contact-heading">GET IN TOUCH</h2>
            <p className="contact-text">
              For any queries or further information, get in touch with us at{" "}
              <a
                href={`mailto:${email || "chris@swfinstitute.org"}`}
                className="contact-email"
              >
                <strong>{email || "chris@swfinstitute.org"}</strong>
              </a>
            </p>
          </div>

          {/* Divider */}
          <div className="contact-divider"></div>

          {/* WHERE THE WORLD'S LEADERS SHAPE THE FUTURE Section */}
          <div className="contact-item">
            <h2 className="contact-heading-large">
              WHERE THE WORLD'S LEADERS SHAPE THE FUTURE
            </h2>
            <a
              href="https://swfi.swoogo.com/swfg20summit2026/begin?reg_type_id=1068547"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="cta-button contact-cta-button">
                REQUEST AN INVITATION
              </button>
            </a>

            <p className="contact-text">
              Be part of the world's most influential conversations. Access is
              by invitation only.
            </p>
          </div>

          {/* Divider */}
          <div className="contact-divider"></div>

          {/* FOLLOW US Section */}
          <div className="contact-item">
            <h2 className="contact-heading">FOLLOW US</h2>
            <div className="social-icons">
              {socialLinks?.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              )}
              {socialLinks?.twitter && (
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              )}
              {socialLinks?.youtube && (
                <a
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              )}
              {socialLinks?.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Side Emblem */}
        <div className="contact-section-right">
          <div className="footer-image-wrapper">
            <img
              src={footerImage}
              alt="Footer visual"
              className="footer-image"
            />
          </div>
        </div>
      </div>

      {/* Footer with Partner Logos */}
      <div className="contact-footer">
        {/* <div className="footer-image-wrapper">
          <img src={footerImage} alt="Footer visual" className="footer-image" />
        </div> */}
        <div className="footer-divider"></div>

        <div className="partner-logos">
          {partnerLogos &&
            partnerLogos.map((logo, index) => (
              <a
                key={index}
                href={logo.link}
                target="_blank"
                rel="noopener noreferrer"
                className="partner-logo-link"
              >
                <img
                  src={logo.src}
                  alt={logo.alt || `Partner ${index + 1}`}
                  className="partner-logo"
                />
              </a>
            ))}
        </div>
      </div>
    </div>
  );
}

export default ContactSection;
