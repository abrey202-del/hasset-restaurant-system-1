import { getCurrentStaff } from "@/lib/auth-actions";
import StaffNav from "@/components/staff-nav";

export default async function StaffAreaLayout({ children }: { children: React.ReactNode }) {
  const staff = await getCurrentStaff();

  return (
    <div className="min-h-screen bg-[#060308] text-[#e8d9b5]">
      <StaffNav role={staff?.role} email={staff?.email} />
      {children}
    </div>
  );
}
