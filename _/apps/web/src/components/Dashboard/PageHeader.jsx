import { Calendar, Download } from "lucide-react";

export function PageHeader({
  title,
  timeFilters,
  selectedTimeFilter,
  onTimeFilterChange,
}) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center">
        <h1 className="text-[24px] font-semibold text-[#1A1A1A] mr-6">
          {title}
        </h1>

        {/* Time Filter Pills */}
        <div className="flex items-center space-x-1 mr-4">
          {timeFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => onTimeFilterChange(filter)}
              className={`h-[32px] px-4 rounded-full text-[12px] font-medium transition-colors ${
                selectedTimeFilter === filter
                  ? "bg-[#2962FF] text-white"
                  : "bg-[#F5F6F9] text-[#4B4E59] hover:bg-[#E4E6EB]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Date Range Selector */}
        <div className="h-[36px] px-4 border border-[#E4E6EB] rounded-lg flex items-center space-x-2">
          <Calendar size={16} className="text-[#8F93A1]" />
          <span className="text-[12px] text-[#4B4E59]">
            Nov 1 — Nov 21, 2024
          </span>
        </div>
      </div>

      {/* Export Button */}
      <button className="h-[36px] px-4 bg-[#2962FF] text-white rounded-lg flex items-center space-x-2 hover:bg-[#1E4FBF] transition-colors">
        <Download size={16} />
        <span className="text-[12px] font-medium">Export Report</span>
      </button>
    </div>
  );
}
