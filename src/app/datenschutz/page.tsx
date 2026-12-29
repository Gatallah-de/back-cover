// Which data the site handles, why, and what happens when a song plays. In German, then in English.
// Next.js shows it at /datenschutz. Linked in the footer. The old address /privacy leads here (next.config.mjs).
import type { Metadata } from "next";
import Owner from "@/components/Owner";
import Paint from "@/components/Paint";
import { preview } from "@/lib/preview";

const title = "Datenschutz";
const description = "Datenschutzerklärung und privacy policy: what Back Cover stores, and what happens when you play a song.";
export const metadata: Metadata = {
  title, description, robots: { index: false }, alternates: { canonical: "/datenschutz" }, openGraph: preview({ title: `${title} — Back Cover`, description }),
};

export default function DatenschutzPage() {
  return (
    <>
      <Paint />
      <German />
      <English />
    </>
  );
}

function German() {
  return (
    <div lang="de">
      <div className="wrap plain">
        <h1 className="name">Datenschutz</h1>
        <p><a href="#english" lang="en">English version</a></p>
        <p className="bio">Auf Back Cover gibt es keine Anmeldung, keine Werbung, keine Formulare zum Absenden persönlicher Angaben und keine Statistik über Besucher. Die Seite selbst setzt keine Cookies.</p>
        <h2>Verantwortlich</h2>
        <Owner country="Deutschland" mail="E-Mail" />
      </div>
      <section className="two" aria-labelledby="spotify-de">
        <div className="wrap">
          <h2 id="spotify-de">Wenn du ein Lied abspielst</h2>
          <p className="bio">Lieder laufen im Player von Spotify. Von Spotify wird nichts geladen, bis du auf einen Abspielknopf drückst. Ab dann verbindet sich dein Browser mit Spotify. Spotify erhält deine IP-Adresse, Angaben zu deinem Browser und was du abspielst, und kann sehen, auf welcher Seite du bist.</p>
          <p className="bio">Spotify setzt Cookies und kann auch anderen Firmen erlauben, Cookies zu setzen. Bist du in diesem Browser bei Spotify angemeldet, kann Spotify das mit deinem Konto verbinden. Back Cover sieht davon nichts.</p>
          <p className="bio">Zweck ist, dass du die Lieder anhören kannst. Rechtsgrundlage ist deine Einwilligung, die du mit dem Druck auf den Abspielknopf gibst (Art. 6 Abs. 1 Buchst. a DSGVO, für Cookies § 25 Abs. 1 TDDDG). Du kannst sie jederzeit für die Zukunft widerrufen: Schließe den Player und lade die Seite neu, dann ist Spotify nicht mehr verbunden. Die Cookies bleiben, bis sie ablaufen oder du sie in den Einstellungen deines Browsers löschst. Was bis dahin geschehen ist, bleibt rechtmäßig.</p>
          <p className="bio">Empfänger ist die Spotify AB, Regeringsgatan 19, 111 53 Stockholm, Schweden. Spotify gibt Daten nach eigenen Angaben auch in Länder außerhalb der EU weiter und stützt sich dabei auf Angemessenheitsbeschlüsse und Standardvertragsklauseln. Wie lange Spotify Daten speichert, legt Spotify fest. Mehr dazu in der <a href="https://www.spotify.com/de/legal/privacy-policy/">Datenschutzrichtlinie</a> und der <a href="https://www.spotify.com/de/legal/cookies-policy/">Cookie-Richtlinie</a> von Spotify.</p>
        </div>
      </section>
      <div className="wrap part">
        <section>
          <h2>Wenn du eine Seite öffnest</h2>
          <p className="bio">Die Seite läuft bei Vercel. Bei jedem Aufruf verarbeitet Vercel deine IP-Adresse, die aufgerufene Adresse mit allem, was darin steht (zum Beispiel Suchwörter oder die Nummern von Alben), den Zeitpunkt und Angaben zu deinem Browser. Das ist nötig, um die Seite auszuliefern, sie sicher zu halten und Fehler zu finden. Darin liegt auch das berechtigte Interesse, auf das sich die Verarbeitung stützt (Art. 6 Abs. 1 Buchst. f DSGVO). Ohne diese Daten lässt sich die Seite nicht anzeigen.</p>
          <p className="bio">Empfänger ist die Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Die Seiten werden in Frankfurt am Main berechnet, Vercel kann Daten aber auch in den USA und anderen Ländern verarbeiten. Vercel ist nach eigenen Angaben nach dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO) und nennt außerdem Standardvertragsklauseln als Grundlage.</p>
          <p className="bio">Die Protokolle der Aufrufe hält Vercel je nach Tarif zwischen einer Stunde und 30 Tagen bereit. Für andere Daten nennt Vercel keine feste Frist, sondern speichert sie so kurz wie nötig. Mehr dazu in der <a href="https://vercel.com/legal/privacy-policy">Datenschutzerklärung von Vercel</a>.</p>
          <p className="bio">Die beiden <a href="https://github.com/Gatallah-de/back-cover#for-your-own-programs">Adressen für andere Programme</a> merken sich die IP-Adresse etwa eine Minute lang im Arbeitsspeicher, damit niemand sie zu oft abfragt. Auch das ist ein berechtigtes Interesse (Art. 6 Abs. 1 Buchst. f DSGVO). Gelöscht wird sie bei der nächsten Abfrage nach Ablauf dieser Minute, spätestens wenn der Server beendet wird.</p>
        </section>
        <section>
          <h2>Wenn du suchst</h2>
          <p className="bio">Was du in die Suche nach Künstlern und Alben eingibst, schickt diese Seite schon beim Tippen an MusicBrainz, ohne deine IP-Adresse. So findet sie auch, was nicht in der eigenen Liste steht. Rechtsgrundlage ist das berechtigte Interesse an einer Suche, die etwas findet (Art. 6 Abs. 1 Buchst. f DSGVO). Die Antworten werden mit dem Suchwort, aber ohne Angaben zu dir zwischengespeichert und frühestens nach einer Woche erneuert.</p>
          <p className="bio">Cover, Texte und Schriften kommen von dieser Seite. MusicBrainz, ListenBrainz, das Cover Art Archive, Wikidata, Wikipedia und Google erfahren deshalb nichts von dir.</p>
        </section>
        <section>
          <h2>Was in deinem Browser gespeichert wird</h2>
          <p className="bio">Deine Favoriten speichert dein Browser (Local Storage), bis du sie entfernst oder die Daten der Seite löschst. Um ihre Farben und Cover zu laden, fragt dein Browser diese Seite nach den Nummern der Alben. Eine Liste deiner Favoriten legt der Server nicht an. Teilst du sie, steht die Liste im Link selbst, im Teil nach dem #, den Browser an keinen Server schicken.</p>
          <p className="bio">Bis du den Tab schließt, merkt sich der Browser außerdem (Session Storage), welches Album „Surprise me“ zuletzt gezeigt hat, damit nicht zweimal dasselbe kommt, und dass sich die Hülle auf der Seite „About“ schon gedreht hat. Die Nummer dieses Albums geht bei der nächsten Überraschung an diese Seite.</p>
          <p className="bio">Das alles dient nur den Funktionen, die du benutzt (§ 25 Abs. 2 Nr. 2 TDDDG, Art. 6 Abs. 1 Buchst. f DSGVO).</p>
        </section>
        <section>
          <h2>Wenn du schreibst</h2>
          <p className="bio">Schreibst du eine E-Mail, werden deine Adresse und deine Nachricht verarbeitet, um dir zu antworten. E-Mails werden bei meinem E-Mail-Anbieter gespeichert. Das ist ein berechtigtes Interesse (Art. 6 Abs. 1 Buchst. f DSGVO). Sie werden gelöscht, wenn die Sache erledigt ist und keine gesetzliche Pflicht dagegen spricht. Du kannst auch auf <a href="https://github.com/Gatallah-de/back-cover/issues">GitHub</a> fragen. Dort ist deine Nachricht öffentlich, und es gelten die Regeln von GitHub.</p>
        </section>
        <section>
          <h2>Namen in den Credits</h2>
          <p className="bio">Die Seite zeigt, wer an einem Album mitgewirkt hat, und kurze Texte über Künstler. Die Angaben stammen aus den öffentlichen Quellen MusicBrainz, ListenBrainz, Wikidata und Wikipedia. Rechtsgrundlage ist das berechtigte Interesse, über Musik zu informieren (Art. 6 Abs. 1 Buchst. f DSGVO). Sie werden etwa einmal im Monat erneuert, die mitgelieferten Listen bekannter Alben und Künstler mit neuen Fassungen der Seite. Steht dort etwas Falsches über dich, schreib an die Adresse oben.</p>
        </section>
        <section>
          <h2>Deine Rechte</h2>
          <p className="bio">Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine Einwilligung kannst du jederzeit für die Zukunft widerrufen (Art. 7 Abs. 3). Eine E-Mail an die Adresse oben genügt.</p>
          <p className="bio"><b>Widerspruch: Stützt sich eine Verarbeitung auf ein berechtigtes Interesse, kannst du ihr aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).</b></p>
          <p className="bio">Du kannst dich bei einer Datenschutzbehörde beschweren (Art. 77 DSGVO), zum Beispiel dort, wo du wohnst oder arbeitest. Hier ist die <a href="https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html">Liste der Behörden in Deutschland</a>.</p>
          <p className="bio">Entscheidungen, die ein Computer allein über dich trifft, und Profile gibt es hier nicht (Art. 22 DSGVO).</p>
        </section>
        <p>Stand: 29. Dezember 2026</p>
      </div>
    </div>
  );
}

function English() {
  return (
    <>
      <div className="wrap plain" id="english">
        <h2 className="name">Privacy</h2>
        <p className="bio">There is no login, no advertising, no form that asks for personal details and no visitor statistics on Back Cover. The site itself sets no cookies.</p>
        <h2>Who is responsible</h2>
        <Owner country="Germany" mail="E-mail" />
      </div>
      <section className="two" aria-labelledby="spotify-en">
        <div className="wrap">
          <h2 id="spotify-en">When you play a song</h2>
          <p className="bio">Songs play in Spotify’s own player. Nothing is loaded from Spotify until you press a play button. From then on, your browser connects to Spotify. Spotify gets your IP address, details about your browser, and what you play, and may see which site you are on.</p>
          <p className="bio">Spotify sets cookies and may let other companies set cookies too. If you are logged in to Spotify in this browser, it can connect this with your account. Back Cover doesn’t see any of it.</p>
          <p className="bio">The purpose is to let you listen to the songs. The legal basis is your consent, which you give by pressing play (Art. 6 para. 1 lit. a GDPR, for cookies § 25 para. 1 of the German TDDDG). You can withdraw it at any time for the future: close the player and reload the page, and Spotify is no longer connected. The cookies stay until they expire or you delete them in the settings of your browser. What happened before stays lawful.</p>
          <p className="bio">The recipient is Spotify AB, Regeringsgatan 19, 111 53 Stockholm, Sweden. Spotify says it also passes data on to countries outside the EU, based on adequacy decisions and standard contractual clauses. Spotify decides how long it keeps data. More in Spotify’s <a href="https://www.spotify.com/legal/privacy-policy/">privacy policy</a> and <a href="https://www.spotify.com/legal/cookies-policy/">cookie policy</a>.</p>
        </div>
      </section>
      <div className="wrap part">
        <section>
          <h2>When you open a page</h2>
          <p className="bio">The site runs on Vercel. Each time you open something, Vercel processes your IP address, the address you open with everything in it (such as search words or the numbers of albums), the time, and details about your browser. This is needed to deliver the site, keep it secure and find errors. That is also the legitimate interest it is based on (Art. 6 para. 1 lit. f GDPR). Without this data the site can’t be shown.</p>
          <p className="bio">The recipient is Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. The pages are made in Frankfurt, Germany, but Vercel may also process data in the USA and other countries. Vercel says it is certified under the EU-US Data Privacy Framework (Art. 45 GDPR), and also names standard contractual clauses as a basis.</p>
          <p className="bio">Vercel keeps the logs of requests available for between one hour and 30 days, depending on the plan. For other data it names no fixed period, only that it keeps them as briefly as necessary. More in <a href="https://vercel.com/legal/privacy-policy">Vercel’s privacy policy</a>.</p>
          <p className="bio">The two <a href="https://github.com/Gatallah-de/back-cover#for-your-own-programs">addresses for other programs</a> keep the IP address in memory for about a minute, to limit how often they can be asked. This is a legitimate interest too (Art. 6 para. 1 lit. f GDPR). It is deleted with the next request after that minute, or at the latest when the server stops.</p>
        </section>
        <section>
          <h2>When you search</h2>
          <p className="bio">What you type into the search for artists and albums is sent from this site to MusicBrainz as you type, without your IP address. That way it also finds what isn’t in the site’s own list. The legal basis is the legitimate interest in a search that finds things (Art. 6 para. 1 lit. f GDPR). The answers are cached with the search words, but without anything about you, and renewed after a week at the earliest.</p>
          <p className="bio">Covers, texts and fonts come from this site, so MusicBrainz, ListenBrainz, the Cover Art Archive, Wikidata, Wikipedia and Google don’t see you.</p>
        </section>
        <section>
          <h2>What is stored in your browser</h2>
          <p className="bio">Your favourites are saved in this browser (local storage) until you remove them or delete the data of the site. To load their colours and covers, your browser asks this site for the numbers of the albums. The server doesn’t make a list of your favourites. If you share them, the list is in the link itself, in the part after the #, which browsers don’t send to any server.</p>
          <p className="bio">Until you close the tab, the browser also remembers (session storage) which album “Surprise me” showed last, so you don’t get the same one twice, and that the sleeve on the page “About” has already turned. The number of that album is sent to this site with the next surprise.</p>
          <p className="bio">All of this only serves the features you use (§ 25 para. 2 no. 2 TDDDG, Art. 6 para. 1 lit. f GDPR).</p>
        </section>
        <section>
          <h2>When you write</h2>
          <p className="bio">If you send an e-mail, your address and your message are processed to answer you. E-mails are stored with my e-mail provider. This is a legitimate interest (Art. 6 para. 1 lit. f GDPR). They are deleted once the matter is settled, unless the law requires keeping them. You can also ask on <a href="https://github.com/Gatallah-de/back-cover/issues">GitHub</a>. Your message is public there, and GitHub’s rules apply.</p>
        </section>
        <section>
          <h2>Names in the credits</h2>
          <p className="bio">The site shows who worked on an album, and short texts about artists. They come from the public sources MusicBrainz, ListenBrainz, Wikidata and Wikipedia. The legal basis is the legitimate interest in informing people about music (Art. 6 para. 1 lit. f GDPR). They are renewed about once a month, and the built-in lists of well-known albums and artists with new versions of the site. If something about you is wrong, write to the address above.</p>
        </section>
        <section>
          <h2>Your rights</h2>
          <p className="bio">You have the right of access (Art. 15 GDPR), to rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18) and data portability (Art. 20). You can withdraw consent at any time for the future (Art. 7 para. 3). An e-mail to the address above is enough.</p>
          <p className="bio"><b>Right to object: where processing is based on a legitimate interest, you can object to it at any time on grounds relating to your particular situation (Art. 21 GDPR).</b></p>
          <p className="bio">You can complain to a data protection authority (Art. 77 GDPR), for example where you live or work. Here is the <a href="https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html">list of authorities in Germany</a>.</p>
          <p className="bio">There are no decisions made about you by a computer alone, and no profiles (Art. 22 GDPR).</p>
        </section>
        <p>As of 29 December 2026</p>
      </div>
    </>
  );
}
