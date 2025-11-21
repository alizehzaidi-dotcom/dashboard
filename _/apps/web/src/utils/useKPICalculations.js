import { useMemo } from "react";

export function useKPICalculations(leadsData, callsData, tasksData) {
  return useMemo(() => {
    const totalLeads = leadsData.length;
    const uniqueLeads = new Set(leadsData.map((lead) => lead.phone)).size;
    const conversions = leadsData.filter(
      (lead) => lead.status === "Converted",
    ).length;
    const conversionRate =
      totalLeads > 0 ? ((conversions / totalLeads) * 100).toFixed(1) : 0;
    const totalCost = leadsData.reduce((sum, lead) => sum + lead.cost, 0);
    const costPerLead =
      totalLeads > 0 ? (totalCost / totalLeads).toFixed(2) : 0;

    const totalCalls = callsData.length;
    const connectedCalls = callsData.filter(
      (call) => call.outcome === "Connected",
    ).length;
    const connectionRate =
      totalCalls > 0 ? ((connectedCalls / totalCalls) * 100).toFixed(1) : 0;
    const avgCallDuration =
      callsData.length > 0
        ? Math.round(
            callsData.reduce((sum, call) => sum + call.duration, 0) /
              callsData.length,
          )
        : 0;

    const completedTasks = tasksData.filter(
      (task) => task.status === "Completed",
    ).length;
    const totalTasks = tasksData.length;
    const taskCompletionRate =
      totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0;

    return {
      totalLeads,
      uniqueLeads,
      conversions,
      conversionRate,
      totalCost,
      costPerLead,
      totalCalls,
      connectedCalls,
      connectionRate,
      avgCallDuration,
      completedTasks,
      totalTasks,
      taskCompletionRate,
    };
  }, [leadsData, callsData, tasksData]);
}
