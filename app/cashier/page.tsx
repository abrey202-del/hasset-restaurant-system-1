import StaffAreaLayout from "@/components/staff-area-layout";
import OrderBoard from "@/components/order-board";

export default function CashierPage() {
  return (
    <StaffAreaLayout>
      <OrderBoard
        title="Cashier · Active Orders"
        filterStatuses={["pending", "preparing", "ready"]}
      />
    </StaffAreaLayout>
  );
}
