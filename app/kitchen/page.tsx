import StaffAreaLayout from "@/components/staff-area-layout";
import OrderBoard from "@/components/order-board";
import { GROUPS } from "@/lib/menu-data";

const FOOD_CATS = GROUPS.find((g) => g.id === "food")?.cats || [];

export default function KitchenPage() {
  return (
    <StaffAreaLayout>
      <OrderBoard
        title="Kitchen Display"
        filterStatuses={["pending", "preparing", "ready"]}
        filterCategories={FOOD_CATS}
      />
    </StaffAreaLayout>
  );
}
