import StaffAreaLayout from "@/components/staff-area-layout";
import OrderBoard from "@/components/order-board";

export default function AdminPage() {
  return (
    <StaffAreaLayout>
      <OrderBoard title="All Orders" />
    </StaffAreaLayout>
  );
}
