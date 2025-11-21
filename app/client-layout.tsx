"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/layout/sidebar/app-sidebar";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isLoginPage = pathname === "/auth/login";
  const isHomePage = pathname === "/";
console.log("pathname", pathname);

  return (
    <>
      {!isLoginPage && <Header />}

      <SidebarProvider>
        <div className="flex flex-1 overflow-hidden">

          {!isLoginPage && !isHomePage && <DashboardSidebar className="pt-16" />}

          <main className="flex-1 overflow-auto">

            {children}

            {!isLoginPage && <Footer />}

          </main>
        </div>
      </SidebarProvider>
    </>
  );
}
