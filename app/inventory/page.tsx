import StaffAreaLayout from "@/components/staff-area-layout";
import { getInventoryItems } from "@/lib/actions";
import InventoryClient from "@/components/inventory-client";

export default async function InventoryPage() {
  const items = await getInventoryItems();

  return (
    <StaffAreaLayout>
      <div className="p-4 max-w-4xl">
        <h1 className="font-serif text-2xl text-[#c39c4b] mb-6">Inventory</h1>
        <InventoryClient initialItems={items} />
      </div>
    </StaffAreaLayout>
  );
}
