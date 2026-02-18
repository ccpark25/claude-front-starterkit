import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      {/* 좌측 사이드바 */}
      <AppSidebar />

      {/* 우측 메인 콘텐츠 */}
      <SidebarInset>
        {/* 상단 헤더 */}
        <AppHeader />

        {/* 페이지 콘텐츠 */}
        <main className="flex-1 overflow-auto p-4 lg:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
