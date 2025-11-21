import { Filter, Download } from "lucide-react";

export function LeadDataTable({ leadsData }) {
  return (
    <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[14px] font-medium text-[#1A1A1A]">Lead Details</h3>
        <div className="flex space-x-2">
          <button className="h-[32px] px-4 border border-[#D0D3DA] rounded-lg flex items-center space-x-2 text-[#4B4E59] hover:text-[#1A1A1A] transition-colors">
            <Filter size={14} />
            <span className="text-[12px]">Filter</span>
          </button>
          <button className="h-[32px] px-4 border border-[#D0D3DA] rounded-lg flex items-center space-x-2 text-[#4B4E59] hover:text-[#1A1A1A] transition-colors">
            <Download size={14} />
            <span className="text-[12px]">Export</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E4E6EB]">
              <th className="text-left py-3 text-[12px] font-semibold text-[#8F93A1] tracking-wider">
                Lead ID
              </th>
              <th className="text-left py-3 text-[12px] font-semibold text-[#8F93A1] tracking-wider">
                Source
              </th>
              <th className="text-left py-3 text-[12px] font-semibold text-[#8F93A1] tracking-wider">
                Phone
              </th>
              <th className="text-left py-3 text-[12px] font-semibold text-[#8F93A1] tracking-wider">
                Campaign
              </th>
              <th className="text-left py-3 text-[12px] font-semibold text-[#8F93A1] tracking-wider">
                Date
              </th>
              <th className="text-left py-3 text-[12px] font-semibold text-[#8F93A1] tracking-wider">
                Status
              </th>
              <th className="text-left py-3 text-[12px] font-semibold text-[#8F93A1] tracking-wider">
                Cost
              </th>
              <th className="text-left py-3 text-[12px] font-semibold text-[#8F93A1] tracking-wider">
                Quality
              </th>
            </tr>
          </thead>
          <tbody>
            {leadsData.map((lead) => (
              <tr
                key={lead.id}
                className="border-b border-[#E4E6EB] hover:bg-[#F7F8FA]"
              >
                <td className="py-3 text-[12px] text-[#1A1A1A]">{lead.id}</td>
                <td className="py-3 text-[12px] text-[#1A1A1A]">
                  {lead.source}
                </td>
                <td className="py-3 text-[12px] text-[#1A1A1A]">
                  {lead.phone}
                </td>
                <td className="py-3 text-[12px] text-[#1A1A1A]">
                  {lead.campaign}
                </td>
                <td className="py-3 text-[12px] text-[#1A1A1A]">{lead.date}</td>
                <td className="py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-[10px] font-medium ${
                      lead.status === "Converted"
                        ? "bg-[#35B777] bg-opacity-10 text-[#35B777]"
                        : lead.status === "Qualified"
                          ? "bg-[#FF9500] bg-opacity-10 text-[#FF9500]"
                          : lead.status === "Contacted"
                            ? "bg-[#2962FF] bg-opacity-10 text-[#2962FF]"
                            : "bg-[#8F93A1] bg-opacity-10 text-[#8F93A1]"
                    }`}
                  >
                    {lead.status}
                  </span>
                </td>
                <td className="py-3 text-[12px] text-[#1A1A1A]">
                  ${lead.cost}
                </td>
                <td className="py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-[10px] font-medium ${
                      lead.quality === "High"
                        ? "bg-[#35B777] bg-opacity-10 text-[#35B777]"
                        : lead.quality === "Medium"
                          ? "bg-[#FF9500] bg-opacity-10 text-[#FF9500]"
                          : "bg-[#F2524F] bg-opacity-10 text-[#F2524F]"
                    }`}
                  >
                    {lead.quality}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
