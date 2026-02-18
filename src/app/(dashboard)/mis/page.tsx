import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MisPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">MIS - 경영 정보</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Management Information System
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>매출 현황</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">MIS 콘텐츠를 여기에 구현하세요.</p>
        </CardContent>
      </Card>
    </div>
  );
}
