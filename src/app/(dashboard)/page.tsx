import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Factory, BarChart3, Users, ShoppingCart } from "lucide-react";

// 대시보드 요약 카드 데이터
const summaryCards = [
  {
    title: "MES 생산 현황",
    value: "85.3%",
    description: "오늘 생산 달성률",
    icon: Factory,
    color: "text-blue-600",
  },
  {
    title: "MIS 매출",
    value: "₩24.5M",
    description: "이번 달 누적",
    icon: BarChart3,
    color: "text-green-600",
  },
  {
    title: "CRM 고객",
    value: "1,284",
    description: "활성 고객 수",
    icon: Users,
    color: "text-purple-600",
  },
  {
    title: "쇼핑몰 주문",
    value: "142",
    description: "오늘 신규 주문",
    icon: ShoppingCart,
    color: "text-orange-600",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div>
        <h1 className="text-2xl font-semibold">대시보드</h1>
        <p className="text-sm text-muted-foreground mt-1">
          통합 관리 시스템 현황
        </p>
      </div>

      {/* 요약 카드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {card.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 추가 콘텐츠 영역 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">최근 활동</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              각 모듈의 최근 활동 내역이 여기에 표시됩니다.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">빠른 통계</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              주요 KPI 지표가 여기에 표시됩니다.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
