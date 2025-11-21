export function CampaignPerformance({ leadsData }) {
  const campaigns = [
    "Summer Sale",
    "Black Friday",
    "Winter Campaign",
    "Organic",
  ];

  return (
    <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
      <h3 className="text-[14px] font-medium text-[#1A1A1A] mb-4">
        Campaign Performance
      </h3>
      <div className="space-y-3">
        {campaigns.map((campaign) => {
          const campaignLeads = leadsData.filter(
            (lead) => lead.campaign === campaign,
          );
          const conversions = campaignLeads.filter(
            (lead) => lead.status === "Converted",
          ).length;
          const conversionRate =
            campaignLeads.length > 0
              ? ((conversions / campaignLeads.length) * 100).toFixed(1)
              : 0;

          return (
            <div
              key={campaign}
              className="border border-[#E4E6EB] rounded-lg p-3"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-[12px] font-medium text-[#1A1A1A]">
                  {campaign}
                </span>
                <span className="text-[10px] text-[#35B777]">
                  {conversionRate}% conv.
                </span>
              </div>
              <div className="flex justify-between text-[10px] text-[#8F93A1]">
                <span>{campaignLeads.length} leads</span>
                <span>{conversions} conversions</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
