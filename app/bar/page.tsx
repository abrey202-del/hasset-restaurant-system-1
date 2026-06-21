import StaffAreaLayout from "@/components/staff-area-layout";
import OrderBoard from "@/components/order-board";
import { GROUPS } from "@/lib/menu-data";

const DRINK_CATS = GROUPS.find((g) => g.id === "drinks")?.cats || [];

export default function BarPage() {
  return (
    <StaffAreaLayout>
      <OrderBoard
        title="Bar Display"
        filterStatuses={["pending", "preparing", "ready"]}
        filterCategories={DRINK_CATS}
      />
    </StaffAreaLayout>
  );
}
