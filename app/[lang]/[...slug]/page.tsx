import { getDictionary } from "../../../dictionaries";
import { Locale } from "../../../i18n-config";

export default async function Page({ params: { lang, slug } }: { params: { lang: Locale, slug: string[] } }) {
  const dict = await getDictionary(lang);
  return (
    <div>
      <pre>{JSON.stringify(dict, null, 2)}</pre>
      <p>Slug: {slug.join("/")}</p>
    </div>
  );
}
