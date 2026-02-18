import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ShopPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">쇼핑몰 관리</h1>
        <p className="text-sm text-muted-foreground mt-1">
          E-Commerce Management
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>주문 현황</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">쇼핑몰 콘텐츠를 여기에 구현하세요.</p>
        </CardContent>
      </Card>
    </div>
  );
}
