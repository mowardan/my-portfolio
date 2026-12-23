import { Stamp } from './Stamp.jsx';

/**
 * Postage-stamp seal for the contact section: MAW wordmark, availability, and
 * location on perforated paper with a cancellation postmark.
 */
export function ContactStamp() {
  return (
    <div
      className="contact-stamp-wrap"
      role="img"
      aria-label="Postage stamp: MAW. Open to internships. Software Engineer — Systems, Backend, Infrastructure. Rabat, Morocco, 2026."
    >
      <Stamp
        className="contact-stamp"
        paper="#ffffff"
        ink="#0a0a0a"
        horizontalPerforations={11}
        verticalPerforations={14}
        perforationDepth={2.6}
        padding="4.5cqw"
      >
        <div className="contact-stamp__inner" aria-hidden="true">
          <div className="contact-stamp__top">
            <span>Rabat · MA</span>
            <span>2026</span>
          </div>
          <p className="contact-stamp__mark">
            MAW<span>.</span>
          </p>
          <div className="contact-stamp__rule" />
          <p className="contact-stamp__title">
            Open to
            <br />
            internships
          </p>
          <p className="contact-stamp__sub">
            Software Engineer
            <br />
            Systems · Backend · Infra
          </p>
          <div className="contact-stamp__bars" />
        </div>
      </Stamp>

      <svg
        className="contact-stamp__postmark"
        viewBox="0 0 190 124"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="50" cy="62" r="39" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="50" cy="62" r="31" stroke="currentColor" strokeWidth="1" />
        <text
          x="50"
          y="55"
          textAnchor="middle"
          fill="currentColor"
          fontSize="7.2"
          fontWeight="600"
          letterSpacing="1.1"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          RABAT
        </text>
        <text
          x="50"
          y="65"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6.2"
          fontWeight="500"
          letterSpacing="1"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          MOROCCO
        </text>
        <text
          x="50"
          y="75"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6.2"
          fontWeight="600"
          letterSpacing="1.4"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          2026
        </text>
        <path
          d="M92 44c7-7 14-7 21 0s14 7 21 0 14-7 21 0 14 7 21 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M92 56c7-7 14-7 21 0s14 7 21 0 14-7 21 0 14 7 21 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M92 68c7-7 14-7 21 0s14 7 21 0 14-7 21 0 14 7 21 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M92 80c7-7 14-7 21 0s14 7 21 0 14-7 21 0 14 7 21 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
