import { LayoutDashboard, RefreshCw, Upload } from "lucide-react";

export function Sidebar({
  navItems,
  activeTab,
  onTabChange,
  onUpload,
  onRefresh,
  loading,
}) {
  return (
    <div className="w-[280px] min-h-screen bg-[#F7F8FA] flex flex-col border-r border-[#E4E6EB]">
      {/* Top bar */}
      <div className="h-[56px] flex items-center px-5 border-b border-[#E4E6EB]">
        <LayoutDashboard
          size={20}
          className="text-[#2962FF]"
          strokeWidth={1.5}
        />
        <span className="ml-3 text-[14px] font-semibold text-[#1A1A1A]">
          Analytics Dashboard
        </span>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-5 py-6 overflow-y-auto">
        <div className="space-y-1">
          {navItems.map((item, index) => (
            <div
              key={index}
              onClick={() => onTabChange(item.key)}
              className={`flex items-center px-3 py-3 rounded-lg cursor-pointer transition-colors relative ${
                item.active
                  ? "text-[#2962FF] font-medium bg-[#2962FF] bg-opacity-5"
                  : "text-[#4B4E59] hover:text-[#2962FF] hover:bg-[#2962FF] hover:bg-opacity-5"
              }`}
            >
              {item.active && (
                <div className="absolute left-[-20px] w-[3px] h-full bg-[#2962FF] rounded-r-full" />
              )}
              <item.icon size={16} className="mr-3" strokeWidth={1.5} />
              <span className="text-[14px] font-medium">{item.name}</span>
            </div>
          ))}
        </div>

        {/* Data Sources Section */}
        <div className="mt-8">
          <div className="text-[10px] font-semibold text-[#B0B3C0] tracking-wider mb-4">
            DATA SOURCES
          </div>
          <div className="space-y-1">
            {[
              "Meta Leads",
              "RingCentral Calls",
              "Campaign Data",
              "CRM Records",
              "Task Management",
            ].map((source, index) => (
              <div
                key={index}
                className="flex items-center px-3 py-2 rounded-lg cursor-pointer text-[#4B4E59] hover:text-[#2962FF] transition-colors"
              >
                <div className="w-2 h-2 bg-[#35B777] rounded-full mr-3" />
                <span className="text-[12px]">{source}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upload & Refresh Buttons */}
      <div className="p-5 border-t border-[#E4E6EB] space-y-3">
        <button
          onClick={onUpload}
          className="w-full h-[36px] bg-[#2962FF] text-white rounded-lg text-[12px] font-medium hover:bg-[#1E4FBF] transition-colors flex items-center justify-center space-x-2"
        >
          <Upload size={14} />
          <span>Upload Data</span>
        </button>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="w-full h-[36px] border border-[#D0D3DA] rounded-lg text-[#4B4E59] text-[12px] font-medium hover:text-[#1A1A1A] transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          <span>Refresh Data</span>
        </button>
      </div>
    </div>
  );
}
