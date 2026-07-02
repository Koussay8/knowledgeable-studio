"use client";

import { useState } from "react";
import Link from "next/link";
import { List } from "@phosphor-icons/react";
import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "/#comment-ca-marche", label: "Comment ça marche" },
  { href: "/bibliotheque", label: "Bibliothèque" },
  { href: "/tarifs", label: "Tarifs" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="Knowledgeable — accueil">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/connexion"
            className="hidden text-sm text-ink-soft transition-colors hover:text-ink sm:block"
          >
            Se connecter
          </Link>
          <Button
            asChild
            size="sm"
            className="hidden bg-ink text-paper hover:bg-ink/90 sm:inline-flex"
          >
            <Link href="/commencer">Éditer mon premier post</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-ink text-paper hover:bg-ink/90 sm:hidden"
          >
            <Link href="/commencer">Commencer</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Ouvrir le menu"
                className="flex h-9 w-9 items-center justify-center rounded-md text-ink md:hidden"
              >
                <List className="h-5 w-5" weight="bold" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-paper">
              <SheetHeader>
                <SheetTitle>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4 pb-6">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-2 py-3 text-base text-ink transition-colors hover:bg-white"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/connexion"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-3 text-base text-ink transition-colors hover:bg-white"
                >
                  Se connecter
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
