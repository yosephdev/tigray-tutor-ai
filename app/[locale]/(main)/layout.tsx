import { Toaster } from "react-hot-toast";
import { noIndex } from "@/lib/seo";

// Dashboard, chat and settings are signed-in screens: keep them out of search.
export const metadata = noIndex;

// Each page in this group renders its own <AppShell title="..."> (sidebar, header and
// AuthGuard). Wrapping here as well drew the header twice.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "0.75rem",
            fontSize: "0.875rem",
          },
        }}
      />
    </>
  );
}
