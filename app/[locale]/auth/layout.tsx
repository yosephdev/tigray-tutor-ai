import { noIndex } from "@/lib/seo";

export const metadata = noIndex;

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
