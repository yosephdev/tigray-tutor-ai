import { pageAlternates } from "@/lib/seo";

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return pageAlternates(params, "/lessons");
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
