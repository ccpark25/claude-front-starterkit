"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Factory,
  BarChart3,
  Users,
  ShoppingCart,
  Settings,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

// 네비게이션 아이템 타입 정의
interface NavChild {
  title: string;
  href: string;
}

interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  children?: NavChild[];
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

// 네비게이션 메뉴 구조 정의
const navGroups: NavGroup[] = [
  {
    label: "메인",
    items: [
      {
        title: "대시보드",
        href: "/",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "업무 시스템",
    items: [
      {
        title: "MES (생산)",
        href: "/mes",
        icon: Factory,
        children: [
          { title: "생산 현황", href: "/mes/production" },
          { title: "작업 지시", href: "/mes/work-order" },
          { title: "품질 관리", href: "/mes/quality" },
        ],
      },
      {
        title: "MIS (경영)",
        href: "/mis",
        icon: BarChart3,
        children: [
          { title: "매출 현황", href: "/mis/sales" },
          { title: "재고 관리", href: "/mis/inventory" },
          { title: "보고서", href: "/mis/reports" },
        ],
      },
      {
        title: "CRM (고객)",
        href: "/crm",
        icon: Users,
        children: [
          { title: "고객 목록", href: "/crm/customers" },
          { title: "상담 관리", href: "/crm/contacts" },
          { title: "마케팅", href: "/crm/marketing" },
        ],
      },
      {
        title: "쇼핑몰",
        href: "/shop",
        icon: ShoppingCart,
        children: [
          { title: "상품 관리", href: "/shop/products" },
          { title: "주문 관리", href: "/shop/orders" },
          { title: "배송 관리", href: "/shop/delivery" },
        ],
      },
    ],
  },
  {
    label: "시스템",
    items: [
      {
        title: "설정",
        href: "/settings",
        icon: Settings,
      },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
            A
          </div>
          <span className="font-semibold text-sm">관리자 시스템</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) =>
                  item.children ? (
                    <Collapsible
                      key={item.href}
                      defaultOpen={pathname.startsWith(item.href)}
                    >
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            isActive={pathname.startsWith(item.href)}
                          >
                            <item.icon className="h-4 w-4" />
                            <span>{item.title}</span>
                            <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenu className="ml-6 mt-1">
                            {item.children.map((child) => (
                              <SidebarMenuItem key={child.href}>
                                <SidebarMenuButton
                                  asChild
                                  isActive={pathname === child.href}
                                >
                                  <Link href={child.href}>{child.title}</Link>
                                </SidebarMenuButton>
                              </SidebarMenuItem>
                            ))}
                          </SidebarMenu>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  ) : (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === item.href}
                      >
                        <Link href={item.href}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <p className="text-xs text-muted-foreground text-center">v1.0.0</p>
      </SidebarFooter>
    </Sidebar>
  );
}
