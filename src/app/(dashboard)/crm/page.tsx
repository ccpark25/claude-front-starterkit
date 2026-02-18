import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CrmPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">CRM - 고객 관리</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Customer Relationship Management
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>고객 목록</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">CRM 콘텐츠를 여기에 구현하세요.</p>
        </CardContent>
      </Card>
    </div>
  );
}
