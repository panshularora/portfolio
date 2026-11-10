import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap dossier">
      <p className="kicker">404</p>
      <h1>Not found.</h1>
      <p className="lede">That page does not exist.</p>
      <Link className="btn" href="/">
        Return
      </Link>
    </div>
  );
}
