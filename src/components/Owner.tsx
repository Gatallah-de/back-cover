// Name, address and e-mail of the person responsible for the site.
// Used by the pages Impressum and Datenschutz.
import { owner } from "@/server/owner";

export default function Owner({ country, mail }: { country: string; mail: string }) {
  const { name, street, city, email, reachable } = owner();
  return (
    <p className="bio">
      {name}<br />
      {street}<br />
      {city}<br />
      {country}<br />
      {mail}: {reachable ? <a href={`mailto:${email}`}>{email}</a> : email}
    </p>
  );
}
