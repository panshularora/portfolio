import { person } from "@/lib/content";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="wrap dossier">
      <Link className="back" href="/">
        back
      </Link>
      <p className="kicker">Legal</p>
      <h1>Privacy</h1>
      <p className="lede">
        This site stores a theme preference and a one-time boot flag in local/session storage. If
        you arrive with UTM query params, they stay in session storage so a note can mention where
        you came from. No analytics pixels. The note form opens your own mail client; nothing is
        stored on a server I control unless you email me.
      </p>
      <p className="serial">Contact {person.email}</p>
    </div>
  );
}
