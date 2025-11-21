export function SalesFunnel({ kpis }) {
  const stages = [
    {
      stage: "Leads",
      count: kpis.totalLeads,
      percentage: 100,
      color: "#8E44AD",
    },
    {
      stage: "Contacted",
      count: Math.floor(kpis.totalLeads * 0.8),
      percentage: 80,
      color: "#2962FF",
    },
    {
      stage: "Qualified",
      count: Math.floor(kpis.totalLeads * 0.6),
      percentage: 60,
      color: "#FF9500",
    },
    {
      stage: "Converted",
      count: kpis.conversions,
      percentage: parseFloat(kpis.conversionRate),
      color: "#35B777",
    },
  ];

  return (
    <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
      <h3 className="text-[14px] font-medium text-[#1A1A1A] mb-6">
        Sales Funnel
      </h3>
      <div className="space-y-4">
        {stages.map((stage) => (
          <div key={stage.stage} className="relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[14px] font-medium text-[#1A1A1A]">
                {stage.stage}
              </span>
              <div className="flex items-center space-x-3">
                <span className="text-[12px] text-[#8F93A1]">
                  {stage.percentage.toFixed(1)}%
                </span>
                <span className="text-[14px] font-medium text-[#1A1A1A]">
                  {stage.count}
                </span>
              </div>
            </div>
            <div className="w-full h-8 bg-[#E4E6EB] rounded-lg overflow-hidden">
              <div
                className="h-full rounded-lg flex items-center justify-center text-white text-[12px] font-medium transition-all duration-500"
                style={{
                  width: `${stage.percentage}%`,
                  backgroundColor: stage.color,
                  minWidth: stage.percentage > 0 ? "60px" : "0px",
                }}
              >
                {stage.percentage > 15 && `${stage.count}`}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
