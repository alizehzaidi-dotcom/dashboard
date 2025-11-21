import { Users, Target, DollarSign, Star } from "lucide-react";
import { KPICard } from "../KPICard";
import { LeadSourcesChart } from "./LeadSourcesChart";
import { CampaignPerformance } from "./CampaignPerformance";
import { LeadDataTable } from "./LeadDataTable";

export function LeadsTab({ kpis, leadsData }) {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <KPICard
          title="Total Leads"
          value={kpis.totalLeads}
          subtitle="All time leads generated"
          trend="positive"
          icon={Users}
          color="#2962FF"
        />
        <KPICard
          title="Unique Leads"
          value={kpis.uniqueLeads}
          subtitle="Deduplicated by phone"
          trend="positive"
          icon={Target}
          color="#35B777"
        />
        <KPICard
          title="Cost Per Lead"
          value={`$${kpis.costPerLead}`}
          subtitle="Average acquisition cost"
          trend="negative"
          icon={DollarSign}
          color="#F2524F"
        />
        <KPICard
          title="Lead Quality Score"
          value="7.8/10"
          subtitle="Based on conversion data"
          trend="positive"
          icon={Star}
          color="#FF9500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-6">
        <LeadSourcesChart leadsData={leadsData} totalLeads={kpis.totalLeads} />
        <CampaignPerformance leadsData={leadsData} />
      </div>

      {/* Lead Data Table */}
      <LeadDataTable leadsData={leadsData} />
    </div>
  );
}
