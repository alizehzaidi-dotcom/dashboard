import React, { useState, useEffect } from "react";
import {
  Target,
  DollarSign,
  Phone,
  FileText,
  Upload,
  RefreshCw,
  X,
} from "lucide-react";
import { Sidebar } from "@/components/Dashboard/Sidebar";
import { TopNavBar } from "@/components/Dashboard/TopNavBar";
import { PageHeader } from "@/components/Dashboard/PageHeader";
import { LeadsTab } from "@/components/Dashboard/LeadsTab/LeadsTab";
import { SalesTab } from "@/components/Dashboard/SalesTab/SalesTab";
import { CallsTab } from "@/components/Dashboard/CallsTab/CallsTab";
import { ProjectsTab } from "@/components/Dashboard/ProjectsTab/ProjectsTab";

export default function PowerBIAnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState("leads");
  const [selectedTimeFilter, setSelectedTimeFilter] = useState("Month");

  // State for real data
  const [leadsData, setLeadsData] = useState({
    leads: [],
    kpis: {},
    sourceData: {},
    campaignData: {},
  });
  const [callsData, setCallsData] = useState({
    calls: [],
    kpis: {},
    agentPerformance: {},
    outcomeData: {},
  });
  const [salesData, setSalesData] = useState({
    sales: [],
    kpis: {},
    sourceRevenue: {},
    agentPerformance: {},
  });
  const [tasksData, setTasksData] = useState({
    tasks: [],
    kpis: {},
    categoryData: {},
    teamWorkload: {},
  });
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Fetch data from APIs
  const fetchData = async () => {
    setLoading(true);
    try {
      const [leadsResponse, callsResponse, salesResponse, tasksResponse] =
        await Promise.all([
          fetch("/api/analytics/leads"),
          fetch("/api/analytics/calls"),
          fetch("/api/analytics/sales"),
          fetch("/api/analytics/tasks"),
        ]);

      const [leads, calls, sales, tasks] = await Promise.all([
        leadsResponse.json(),
        callsResponse.json(),
        salesResponse.json(),
        tasksResponse.json(),
      ]);

      if (leads.success) setLeadsData(leads.data);
      if (calls.success) setCallsData(calls.data);
      if (sales.success) setSalesData(sales.data);
      if (tasks.success) setTasksData(tasks.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Upload modal component
  const UploadModal = () => {
    const [uploadType, setUploadType] = useState("leads");
    const [uploadData, setUploadData] = useState("");
    const [uploading, setUploading] = useState(false);

    const handleUpload = async () => {
      if (!uploadData.trim()) return;

      setUploading(true);
      try {
        // Parse the data (expecting JSON format)
        const parsedData = JSON.parse(uploadData);

        const response = await fetch("/api/analytics/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            dataType: uploadType,
            data: Array.isArray(parsedData) ? parsedData : [parsedData],
            options: { deduplicateByPhone: true },
          }),
        });

        const result = await response.json();

        if (result.success) {
          alert(
            `Upload successful! ${result.results.successfulInserts} records inserted.`,
          );
          setShowUploadModal(false);
          setUploadData("");
          fetchData(); // Refresh data
        } else {
          alert(`Upload failed: ${result.error}`);
        }
      } catch (error) {
        alert(`Upload failed: ${error.message}`);
      } finally {
        setUploading(false);
      }
    };

    const sampleData = {
      leads: `[
  {
    "name": "John Smith",
    "phone": "555-0123",
    "email": "john@email.com",
    "source": "Meta",
    "campaign": "Summer Sale",
    "status": "New",
    "cost": 25.50,
    "quality": "High"
  }
]`,
      calls: `[
  {
    "phone_number": "555-0123",
    "agent": "John Doe",
    "duration": 245,
    "outcome": "Connected",
    "date": "2024-11-01",
    "type": "First"
  }
]`,
      sales: `[
  {
    "phone_number": "555-0123",
    "agent": "John Doe",
    "value": 1250.00,
    "date": "2024-11-01",
    "product": "Premium Service",
    "status": "Paid"
  }
]`,
      tasks: `[
  {
    "title": "Follow up with leads",
    "status": "Completed",
    "category": "Sales",
    "assignee": "John Doe",
    "priority": "High"
  }
]`,
    };

    if (!showUploadModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-[600px] max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[18px] font-semibold text-[#1A1A1A]">
              Upload Data
            </h2>
            <button
              onClick={() => setShowUploadModal(false)}
              className="text-[#8F93A1] hover:text-[#1A1A1A]"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mb-4">
            <label className="text-[12px] font-medium text-[#8F93A1] block mb-2">
              Data Type
            </label>
            <select
              value={uploadType}
              onChange={(e) => setUploadType(e.target.value)}
              className="w-full h-[36px] border border-[#E4E6EB] rounded-lg px-3 text-[14px]"
            >
              <option value="leads">Leads (Meta, CRM, etc.)</option>
              <option value="calls">Calls (RingCentral, etc.)</option>
              <option value="sales">Sales & Conversions</option>
              <option value="tasks">Tasks & Projects</option>
              <option value="campaigns">Campaign Data</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="text-[12px] font-medium text-[#8F93A1] block mb-2">
              Data (JSON Format) - Sample:
            </label>
            <textarea
              value={uploadData}
              onChange={(e) => setUploadData(e.target.value)}
              placeholder={sampleData[uploadType]}
              className="w-full h-[200px] border border-[#E4E6EB] rounded-lg p-3 text-[12px] font-mono resize-none"
            />
          </div>

          <div className="flex space-x-3">
            <button
              onClick={() => setUploadData(sampleData[uploadType])}
              className="h-[36px] px-4 border border-[#D0D3DA] rounded-lg text-[#4B4E59] text-[12px] hover:text-[#1A1A1A] transition-colors"
            >
              Use Sample Data
            </button>
            <button
              onClick={handleUpload}
              disabled={uploading || !uploadData.trim()}
              className="h-[36px] px-4 bg-[#2962FF] text-white rounded-lg text-[12px] hover:bg-[#1E4FBF] transition-colors disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload Data"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const timeFilters = ["Today", "Week", "Month", "Quarter", "Year"];

  const navItems = [
    {
      name: "Lead Generation",
      icon: Target,
      key: "leads",
      active: activeTab === "leads",
    },
    {
      name: "Sales & Conversion",
      icon: DollarSign,
      key: "sales",
      active: activeTab === "sales",
    },
    {
      name: "Call Performance",
      icon: Phone,
      key: "calls",
      active: activeTab === "calls",
    },
    {
      name: "Project Management",
      icon: FileText,
      key: "projects",
      active: activeTab === "projects",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen bg-white font-inter items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#2962FF] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[14px] text-[#8F93A1]">
            Loading analytics data...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-white font-inter">
      {/* Upload Modal */}
      <UploadModal />

      <Sidebar
        navItems={navItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onUpload={() => setShowUploadModal(true)}
        onRefresh={fetchData}
        loading={loading}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <TopNavBar />

        {/* Page Content */}
        <div className="flex-1 p-8">
          <PageHeader
            title={
              navItems.find((item) => item.key === activeTab)?.name ||
              "Dashboard"
            }
            timeFilters={timeFilters}
            selectedTimeFilter={selectedTimeFilter}
            onTimeFilterChange={setSelectedTimeFilter}
          />

          {/* Tab Content */}
          {activeTab === "leads" && <LeadsTab data={leadsData} />}
          {activeTab === "sales" && <SalesTab data={salesData} />}
          {activeTab === "calls" && <CallsTab data={callsData} />}
          {activeTab === "projects" && <ProjectsTab data={tasksData} />}
        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        .transition-colors {
          transition: color 150ms ease-out, background-color 150ms ease-out;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
