import StaffAreaLayout from "@/components/staff-area-layout";
import { getAnalyticsSummary } from "@/lib/actions";
import AnalyticsCharts from "@/components/analytics-charts";

export default async function AnalyticsPage() {
  const data = await getAnalyticsSummary(30);

  if (!data) {
    return (
      <StaffAreaLayout>
        <div className="p-4 text-[#e8d9b5]/50">Could not load analytics data.</div>
      </StaffAreaLayout>
    );
  }

  return (
    <StaffAreaLayout>
      <div className="p-4 max-w-5xl">
        <h1 className="font-serif text-2xl text-[#c39c4b] mb-6">Analytics · Last 30 Days</h1>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-5">
            <p className="text-[#e8d9b5]/40 text-xs uppercase tracking-wide mb-2">Total Revenue</p>
            <p className="font-serif text-2xl text-[#c39c4b] font-bold">
              {data.totalRevenue.toFixed(0)} ETB
            </p>
          </div>
          <div className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-5">
            <p className="text-[#e8d9b5]/40 text-xs uppercase tracking-wide mb-2">Total Orders</p>
            <p className="font-serif text-2xl text-[#c39c4b] font-bold">{data.totalOrders}</p>
          </div>
          <div className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-5">
            <p className="text-[#e8d9b5]/40 text-xs uppercase tracking-wide mb-2">Avg Order Value</p>
            <p className="font-serif text-2xl text-[#c39c4b] font-bold">
              {data.avgOrderValue.toFixed(0)} ETB
            </p>
          </div>
        </div>

        <AnalyticsCharts
          revenueTimeline={data.revenueTimeline}
          topItems={data.topItems}
          categoryBreakdown={data.categoryBreakdown}
        />
      </div>
    </StaffAreaLayout>
  );
}
