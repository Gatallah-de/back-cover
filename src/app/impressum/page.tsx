// Who is responsible for the site, as German law asks for.
// Next.js shows it at /impressum. Linked in the footer.
import type { Metadata } from "next";
import Owner from "@/components/Owner";
import Paint from "@/components/Paint";
import { preview } from "@/lib/preview";

const title = "Impressum";
const description = "Who is responsible for Back Cover.";
export const metadata: Metadata = {
  title, description, robots: { index: false }, alternates: { canonical: "/impressum" }, openGraph: preview({ title: `${title} — Back Cover`, description }),
};

export default function ImpressumPage() {
  return (
    <>
      <Paint />
      <div className="wrap plain" lang="de">
        <h1 className="name">Impressum</h1>
        <h2>Angaben gemäß § 18 Abs. 1 MStV</h2>
        <Owner country="Deutschland" mail="E-Mail" />
      </div>
      <section className="two" aria-labelledby="english">
        <div className="wrap">
          <h2 id="english">Legal notice</h2>
          <p className="bio">Information according to § 18 para. 1 of the German Interstate Media Treaty (MStV):</p>
          <Owner country="Germany" mail="E-mail" />
        </div>
      </section>
    </>
  );
}
