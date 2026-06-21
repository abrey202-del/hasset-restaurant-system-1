import HassetMenu from "@/components/hasset-menu";
import { getLiveMenuData } from "@/lib/actions";

export default async function Home() {
  const { menuData, groupCats } = await getLiveMenuData();

  if (Object.keys(menuData).length === 0) {
    return (
      <div className="min-h-screen bg-[#060308] text-[#e8d9b5] flex items-center justify-center px-6 text-center">
        <div>
          <h1 className="font-serif text-2xl text-[#c39c4b] mb-2">Menu coming soon</h1>
          <p className="text-[#e8d9b5]/50 text-sm">
            We&rsquo;re still setting up the menu. Please check back shortly.
          </p>
        </div>
      </div>
    );
  }

  return <HassetMenu menuData={menuData} groupCats={groupCats} />;
}
