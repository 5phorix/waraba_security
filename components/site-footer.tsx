import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="brand footer-brand">
            <Image src="/logo/logo.png" width={72} height={72} alt="" />
            <span>WARABA <small>SECURITY</small></span>
          </Link>
          <p>La vigilance humaine au service de votre tranquillité.</p>
        </div>
        <div><h2>Explorer</h2><Link href="/services">Nos services</Link><Link href="/a-propos">Notre entreprise</Link><Link href="/devis">Demander un devis</Link></div>
        <div><h2>Nous contacter</h2><a href="mailto:contact@warabasecurity.fr">contact@warabasecurity.fr</a><p>Centre-Val de Loire</p></div>
      </div>
      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} Waraba Security</p>
        <div><Link href="/mentions-legales">Mentions légales</Link><Link href="/politique-confidentialite">Confidentialité</Link></div>
      </div>
    </footer>
  );
}
