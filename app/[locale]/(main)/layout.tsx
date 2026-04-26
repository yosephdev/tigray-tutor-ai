import { AppShell } from "@/components/layout/AppShell";
import { Toaster } from "react-hot-toast";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell>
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
    </AppShell>
  );
}
