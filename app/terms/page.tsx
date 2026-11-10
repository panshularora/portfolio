import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="wrap dossier">
      <Link className="back" href="/">
        back
      </Link>
      <p className="kicker">Legal</p>
      <h1>Terms</h1>
      <p className="lede">
        This is a personal site. Project writeups describe my work as I understand it. Linked
        repositories and demos have their own licenses. Do not scrape the 3D scene as a product
        asset. If you want to reuse an idea, ask.
      </p>
    </div>
  );
}
