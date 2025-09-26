import { PageHeader } from '@/components/page-header';
import { StockAlertForm } from '@/components/alerts/stock-alert-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AlertsPage() {
  return (
    <div className="p-4 md:p-8">
      <PageHeader
        title="Stock Alert Configuration"
        description="Use AI to predict consumption and set optimal alert thresholds."
      />
      <Card>
          <CardHeader>
              <CardTitle>Configure Alert</CardTitle>
              <CardDescription>Select an item and provide details to generate a stock alert threshold.</CardDescription>
          </CardHeader>
          <CardContent>
             <StockAlertForm />
          </CardContent>
      </Card>
    </div>
  );
}
