import { PageHeader } from '@/components/page-header';
import { items } from '@/lib/data';
import { DataTable } from '@/components/items/data-table';
import { Button } from '@/components/ui/button';
import { PlusCircle, ScanLine } from 'lucide-react';

export default function ItemsPage() {
  return (
    <div className="p-4 md:p-8">
      <PageHeader title="Items" description="Manage your assets and inventory.">
        <div className="flex items-center gap-2">
            <Button variant="outline"><ScanLine className="mr-2 h-4 w-4" /> Scan Code</Button>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Item</Button>
        </div>
      </PageHeader>
      <DataTable data={items} />
    </div>
  );
}
