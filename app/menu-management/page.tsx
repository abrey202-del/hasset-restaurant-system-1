import StaffAreaLayout from "@/components/staff-area-layout";
import { getAllMenuItems } from "@/lib/actions";
import MenuManagementClient from "@/components/menu-management-client";

export default async function MenuManagementPage() {
  const items = await getAllMenuItems();

  return (
    <StaffAreaLayout>
      <div className="p-4 max-w-4xl">
        <h1 className="font-serif text-2xl text-[#c39c4b] mb-6">Menu Management</h1>
        <MenuManagementClient initialItems={items} />
      </div>
    </StaffAreaLayout>
  );
}
