import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DatePickerWithRange } from '@/components/reports/date-range-picker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { locations } from '@/lib/data';
import { ItemValuationChart } from '@/components/dashboard/item-valuation-chart';
import { MovementChart } from '@/components/reports/movement-chart';

export default function ReportsPage() {
    return (
        <div className="p-4 md:p-8">
            <PageHeader
                title="Reports"
                description="Gain insights into item valuation and movement."
            />
            <div className="flex items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-2">
                    <DatePickerWithRange />
                    <Select>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="All Locations" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Locations</SelectItem>
                            {locations.map(loc => (
                                <SelectItem key={loc.value} value={loc.value}>{loc.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="grid gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Item Valuation</CardTitle>
                        <CardDescription>Total asset value grouped by category.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ItemValuationChart />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Item Movement</CardTitle>
                        <CardDescription>Items added vs. items removed over the selected period.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <MovementChart />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
