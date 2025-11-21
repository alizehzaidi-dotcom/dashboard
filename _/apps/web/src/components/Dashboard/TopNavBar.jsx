import { Search, Bell, ChevronDown } from "lucide-react";

export function TopNavBar() {
  return (
    <div className="h-[64px] bg-white border-b border-[#E4E6EB] flex items-center justify-between px-8">
      {/* Search Field */}
      <div className="w-[400px] h-[36px] border border-[#E4E6EB] rounded-md flex items-center px-4">
        <Search size={16} className="text-[#8F93A1] mr-3" />
        <input
          type="text"
          placeholder="Search leads, campaigns, calls..."
          className="flex-1 text-[14px] text-[#1A1A1A] bg-transparent outline-none placeholder-[#ACB1C0]"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        <div className="text-[12px] text-[#8F93A1]">
          Last updated: 2 min ago
        </div>
        <Bell size={20} className="text-[#8F93A1]" />
        <div className="w-8 h-8 bg-[#2962FF] rounded-full flex items-center justify-center">
          <span className="text-[12px] font-medium text-white">AD</span>
        </div>
        <span className="text-[12px] text-[#1A1A1A] font-medium">
          Admin User
        </span>
        <ChevronDown size={16} className="text-[#8F93A1]" />
      </div>
    </div>
  );
}
