import Link from "next/link";
import { Logo } from "@/components/site/logo";

const columns = [
  {
    title: "Produit",
    links: [
      { href: "/#comment-ca-marche", label: "Comment ça marche" },
      { href: "/bibliotheque", label: "Bibliothèque d'épisodes" },
      { href: "/tarifs", label: "Tarifs" },
    ],
  },
  {
    title: "Pour les auteurs",
    links: [
      { href: "/#sources", label: "Sources acceptées" },
      { href: "/#voix", label: "Votre voix, pas une voix générique" },
      { href: "/#distribution", label: "Distribution" },
    ],
  },
  {
    title: "Marque",
    links: [
      { href: "/a-propos", label: "À propos" },
      { href: "mailto:bonjour@knowledgeable.studio", label: "Contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-[26ch] text-sm text-ink-soft">
              L&apos;édition audio de ce que vous publiez déjà.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-xs uppercase tracking-wide text-ink-soft">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink transition-colors hover:text-marginalia-text"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Knowledgeable.studio</p>
          <p>Édité par des auteurs, pour des auteurs.</p>
        </div>
      </div>
    </footer>
  );
}
