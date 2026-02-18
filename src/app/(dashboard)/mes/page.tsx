import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">MES - 생산 관리</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manufacturing Execution System
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>생산 현황</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">MES 콘텐츠를 여기에 구현하세요.</p>
        </CardContent>
      </Card>
    </div>
  );
}
