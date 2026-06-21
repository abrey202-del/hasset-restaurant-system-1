import StaffAreaLayout from "@/components/staff-area-layout";
import { getOwnerOverview } from "@/lib/actions";

export default async function OwnerPage() {
  const overview = await getOwnerOverview();

  return (
    <StaffAreaLayout>
      <div className="p-4 max-w-4xl">
        <h1 className="font-serif text-2xl text-[#c39c4b] mb-6">Owner Dashboard</h1>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-5">
            <p className="text-[#e8d9b5]/40 text-xs uppercase tracking-wide mb-2">Revenue Today</p>
            <p className="font-serif text-3xl text-[#c39c4b] font-bold">
              {overview.revenueToday.toFixed(0)} ETB
            </p>
          </div>
          <div className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-5">
            <p className="text-[#e8d9b5]/40 text-xs uppercase tracking-wide mb-2">Orders Today</p>
            <p className="font-serif text-3xl text-[#c39c4b] font-bold">{overview.ordersToday}</p>
          </div>
          <div className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-5">
            <p className="text-[#e8d9b5]/40 text-xs uppercase tracking-wide mb-2">Low Stock Items</p>
            <p
              className={`font-serif text-3xl font-bold ${
                overview.lowStockCount > 0 ? "text-red-400" : "text-[#c39c4b]"
              }`}
            >
              {overview.lowStockCount}
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <a
            href="/analytics"
            className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-4 hover:border-[#c39c4b]/50 transition-colors"
          >
            <p className="text-[#c39c4b] font-semibold mb-1">View Full Analytics →</p>
            <p className="text-[#e8d9b5]/40">Revenue trends, top items, category breakdown</p>
          </a>
          <a
            href="/inventory"
            className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-4 hover:border-[#c39c4b]/50 transition-colors"
          >
            <p className="text-[#c39c4b] font-semibold mb-1">Manage Inventory →</p>
            <p className="text-[#e8d9b5]/40">Stock levels, restocking, waste tracking</p>
          </a>
        </div>
      </div>
    </StaffAreaLayout>
  );
}
