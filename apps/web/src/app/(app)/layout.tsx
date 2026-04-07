import { AppShell, BottomTabBar } from "@/components/shared";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell>
      <div className="pb-20">{children}</div>
      <BottomTabBar />
    </AppShell>
  );
}
