import Link from "next/link";

const footerLinks = [
  { label: "Platform Status", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Help Center", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row md:px-6 lg:px-8">
        <p className="label-caps text-label-sm font-bold text-on-surface">
          © 2026 CareerForge AI. All rights reserved.
        </p>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded px-1 text-body-sm text-on-surface-variant transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
