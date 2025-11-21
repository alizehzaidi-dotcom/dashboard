import { ArrowUp, ArrowDown } from "lucide-react";

export function KPICard({
  title,
  value,
  subtitle,
  trend = "neutral",
  icon: Icon,
  color = "#2962FF",
}) {
  return (
    <div className="bg-white border border-[#E8E9EF] rounded-lg p-6 h-[140px]">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${color}10` }}
          >
            <Icon size={20} style={{ color }} />
          </div>
          <div>
            <h3 className="text-[12px] font-medium text-[#8F93A1] uppercase tracking-wide">
              {title}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-[24px] font-semibold text-[#1A1A1A]">
                {value}
              </span>
              {trend !== "neutral" && (
                <div
                  className={`flex items-center space-x-1 ${trend === "positive" ? "text-[#35B777]" : "text-[#F2524F]"}`}
                >
                  {trend === "positive" ? (
                    <ArrowUp size={12} />
                  ) : (
                    <ArrowDown size={12} />
                  )}
                  <span className="text-[10px] font-medium">12%</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {subtitle && (
        <p className="text-[12px] text-[#8F93A1] mt-2">{subtitle}</p>
      )}
    </div>
  );
}
