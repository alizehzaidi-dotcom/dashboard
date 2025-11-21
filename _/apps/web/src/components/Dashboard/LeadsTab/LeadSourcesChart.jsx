export function LeadSourcesChart({ leadsData, totalLeads }) {
  const sources = ["Meta", "Google Ads", "RingCentral", "Landing Page", "Bing"];
  const colors = ["#2962FF", "#35B777", "#F2524F", "#FF9500", "#8E44AD"];

  return (
    <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
      <h3 className="text-[14px] font-medium text-[#1A1A1A] mb-4">
        Leads by Source
      </h3>
      <div className="space-y-4">
        {sources.map((source, index) => {
          const count = leadsData.filter(
            (lead) => lead.source === source,
          ).length;
          const percentage =
            totalLeads > 0 ? ((count / totalLeads) * 100).toFixed(1) : 0;

          return (
            <div key={source} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colors[index] }}
                />
                <span className="text-[12px] text-[#1A1A1A]">{source}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-20 h-2 bg-[#E4E6EB] rounded-full">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: colors[index],
                    }}
                  />
                </div>
                <span className="text-[12px] font-medium text-[#1A1A1A] w-8">
                  {count}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
