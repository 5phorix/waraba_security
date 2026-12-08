"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Nos services" },
  { href: "/a-propos", label: "Notre entreprise" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image src="/logo/logo.png" width={72} height={72} alt="" priority />
          <span>WARABA <small>SECURITY</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="navigation" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Navigation principale">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <Link className="button button-small" href="/devis" onClick={() => setOpen(false)}>Demander un devis <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
