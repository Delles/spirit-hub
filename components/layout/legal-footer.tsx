import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/numerologie/calea-vietii", label: "Calea Vieții" },
  { href: "/numerologie/an-personal", label: "An Personal" },
  { href: "/bioritm", label: "Bioritm" },
  { href: "/ghiduri", label: "Ghiduri" },
  { href: "/despre", label: "Despre" },
  { href: "/contact", label: "Contact" },
  { href: "/confidentialitate", label: "Confidențialitate" },
  { href: "/termeni", label: "Termeni" },
] as const;

export function LegalFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/20 px-4 py-6 text-sm text-white/60">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>SpiritHub.ro oferă conținut simbolic pentru reflecție personală și divertisment.</p>
        <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Linkuri utile și legale">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} prefetch={false} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
