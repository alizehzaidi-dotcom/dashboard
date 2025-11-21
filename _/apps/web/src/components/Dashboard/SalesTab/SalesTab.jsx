import { Target, TrendingUp, DollarSign, BarChart3 } from "lucide-react";
import { KPICard } from "../KPICard";
import { SalesFunnel } from "./SalesFunnel";

export function SalesTab({ kpis }) {
  return (
    <div className="space-y-6">
      {/* Sales KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <KPICard
          title="Total Conversions"
          value={kpis.conversions}
          subtitle="Leads that converted"
          trend="positive"
          icon={Target}
          color="#35B777"
        />
        <KPICard
          title="Conversion Rate"
          value={`${kpis.conversionRate}%`}
          subtitle="Leads to conversions"
          trend="positive"
          icon={TrendingUp}
          color="#2962FF"
        />
        <KPICard
          title="Revenue"
          value="$24,500"
          subtitle="Total sales revenue"
          trend="positive"
          icon={DollarSign}
          color="#35B777"
        />
        <KPICard
          title="Avg. Deal Size"
          value="$1,225"
          subtitle="Average conversion value"
          trend="neutral"
          icon={BarChart3}
          color="#FF9500"
        />
      </div>

      {/* Sales Funnel */}
      <SalesFunnel kpis={kpis} />
    </div>
  );
}
