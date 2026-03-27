import { motion } from "framer-motion";

import Logo from "./Logo";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "Resume Analysis", href: "#features" },
  { label: "ATS Score", href: "#analytics" },
  { label: "AI Suggestions", href: "#features" },
];

const companyLinks = [
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms", href: "#" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.42-4.04-1.42a3.18 3.18 0 0 0-1.33-1.76c-1.09-.75.08-.73.08-.73a2.51 2.51 0 0 1 1.84 1.22 2.56 2.56 0 0 0 3.49 1 2.56 2.56 0 0 1 .76-1.61c-2.67-.31-5.48-1.34-5.48-5.95a4.67 4.67 0 0 1 1.24-3.24 4.34 4.34 0 0 1 .12-3.19s1.01-.32 3.3 1.24a11.41 11.41 0 0 1 6 0c2.29-1.56 3.29-1.24 3.29-1.24a4.34 4.34 0 0 1 .12 3.19 4.66 4.66 0 0 1 1.24 3.24c0 4.62-2.82 5.63-5.5 5.93a2.87 2.87 0 0 1 .82 2.22v3.29c0 .32.21.7.83.58A12 12 0 0 0 12 .5Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M4.98 3.5A2.48 2.48 0 1 0 5 8.46 2.48 2.48 0 0 0 4.98 3.5ZM3 9.5h3.96V21H3V9.5Zm7.02 0H13.8v1.57h.05c.52-.98 1.79-2.02 3.69-2.02 3.95 0 4.68 2.6 4.68 5.98V21h-3.96v-5.28c0-1.26-.02-2.88-1.75-2.88-1.75 0-2.02 1.37-2.02 2.79V21h-3.96V9.5Z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-6.41L6.45 22H3.34l7.25-8.29L1 2h6.4l4.43 5.85L18.9 2Zm-1.1 18h1.73L6.46 3.9H4.6L17.8 20Z" />
      </svg>
    ),
  },
];

function FooterLink({ href, children }) {
  return (
    <a href={href} className="text-sm text-[#94A3B8] transition duration-200 hover:text-[#22D3EE]">
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="mt-14 rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,rgba(5,8,22,0.96),rgba(3,6,18,0.98))] px-6 py-8 shadow-[0_20px_100px_rgba(0,0,0,0.32)] sm:px-8 sm:py-10">
      <div className="grid gap-8 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.9fr]">
        <div className="mx-auto max-w-sm sm:mx-0">
          <Logo size="sm" animated={false} className="justify-center sm:justify-start" />
          <p className="mt-4 text-sm text-white">AI-powered resume intelligence</p>
          <p className="mt-3 max-w-xs text-sm leading-7 text-[#94A3B8]">
            Premium ATS scoring, guided improvements, and cleaner career decisions in one focused workspace.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">Product</p>
          <div className="mt-4 space-y-3">
            {productLinks.map((link) => (
              <div key={link.label}>
                <FooterLink href={link.href}>{link.label}</FooterLink>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">Company</p>
          <div className="mt-4 space-y-3">
            {companyLinks.map((link) => (
              <div key={link.label}>
                <FooterLink href={link.href}>{link.label}</FooterLink>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">Connect</p>
          <div className="mt-4 flex items-center justify-center gap-3 sm:justify-start">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ y: -2, scale: 1.04 }}
                transition={{ duration: 0.18 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#c8d5ee] shadow-[0_0_0_rgba(34,211,238,0)] transition hover:border-[#22D3EE]/35 hover:text-[#22D3EE] hover:shadow-[0_0_22px_rgba(34,211,238,0.18)]"
                aria-label={link.label}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-5 text-center sm:text-left">
        <p className="text-sm text-[#94A3B8]">(c) 2026 ResumeX.ai - All rights reserved</p>
      </div>
    </footer>
  );
}
