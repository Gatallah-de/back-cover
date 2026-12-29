// Who is responsible for the site. Only the server knows the variables.
// Used by components/Owner.tsx.
import "server-only";
import { ownerFrom } from "@/lib/owner";

export const owner = () => ownerFrom(process.env);
