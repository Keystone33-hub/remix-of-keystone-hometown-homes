import type { ReactNode } from "react";
import { socials } from "./nav-links";

const ICONS: Record<string, ReactNode> = {
  Facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z" />,
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" />
    </>
  ),
  LinkedIn: (
    <>
      <rect x="3" y="9" width="4" height="12" />
      <circle cx="5" cy="5" r="2" />
      <path d="M10 9h4v2a4 4 0 0 1 7 3v7h-4v-6a2 2 0 0 0-4 0v6h-3z" />
    </>
  ),
  YouTube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="M10 9l5 3-5 3z" />
    </>
  ),
};

export function SocialLinks() {
  return (
    <ul className="social-links">
      {socials.map(({ name, url }) => {
        const icon = (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {ICONS[name]}
          </svg>
        );
        return (
          <li key={name}>
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener"
                aria-label={`Keystone Signature Realty on ${name}`}
              >
                {icon}
              </a>
            ) : (
              <span
                className="social-soon"
                role="img"
                aria-label={`${name} (link coming soon)`}
                title={`${name}: link coming soon`}
              >
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
