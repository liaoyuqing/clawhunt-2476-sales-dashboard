import { AppHeader } from "@/components/layout/AppHeader";
import { DashboardView } from "@/components/sales/DashboardView";
import { getDashboardPayload } from "@/lib/dashboard-service";

export const dynamic = "force-dynamic";

export default async function SalesDashboardPage() {
  const payload = await getDashboardPayload("self");

  return (
    <>
      <AppHeader />
      <DashboardView initialData={payload} />
    </>
  );
}

