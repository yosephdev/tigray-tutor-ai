import { notFound } from "next/navigation";

// Any unmatched path under /[locale] renders the localized not-found page.
export default function CatchAll() {
  notFound();
}
