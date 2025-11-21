import { Phone, TrendingUp, BarChart3, RotateCcw } from "lucide-react";
import { KPICard } from "../KPICard";
import { AgentPerformance } from "./AgentPerformance";
import { CallOutcomes } from "./CallOutcomes";

export function CallsTab({ kpis, callsData }) {
  return (
    <div className="space-y-6">
      {/* Call Performance KPIs */}
      <div className="grid grid-cols-4 gap-6">
        <KPICard
          title="Total Calls"
          value={kpis.totalCalls}
          subtitle="All call attempts"
          trend="positive"
          icon={Phone}
          color="#2962FF"
        />
        <KPICard
          title="Connection Rate"
          value={`${kpis.connectionRate}%`}
          subtitle="Calls that connected"
          trend="positive"
          icon={TrendingUp}
          color="#35B777"
        />
        <KPICard
          title="Avg. Duration"
          value={`${Math.floor(kpis.avgCallDuration / 60)}:${(kpis.avgCallDuration % 60).toString().padStart(2, "0")}`}
          subtitle="Average call time"
          trend="neutral"
          icon={BarChart3}
          color="#FF9500"
        />
        <KPICard
          title="Follow-ups"
          value={
            callsData.filter((call) => call.attemptType === "Follow-up").length
          }
          subtitle="Second+ attempts"
          trend="positive"
          icon={RotateCcw}
          color="#8E44AD"
        />
      </div>

      {/* Call Performance Charts */}
      <div className="grid grid-cols-2 gap-6">
        <AgentPerformance callsData={callsData} />
        <CallOutcomes callsData={callsData} totalCalls={kpis.totalCalls} />
      </div>
    </div>
  );
}
