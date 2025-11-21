import React from "react";
import {
  BookOpen,
  Database,
  BarChart3,
  Upload,
  Settings,
  Eye,
  Download,
} from "lucide-react";

export default function PowerBIGuide() {
  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Header */}
      <div className="bg-[#2962FF] text-white py-12">
        <div className="max-w-4xl mx-auto px-8">
          <div className="flex items-center space-x-4 mb-4">
            <BookOpen size={32} />
            <h1 className="text-[32px] font-semibold">
              Complete Power BI Analytics Guide
            </h1>
          </div>
          <p className="text-[16px] text-blue-100">
            Your comprehensive guide to building Power BI-style analytics
            dashboards with web technology
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-8 py-12">
        {/* Table of Contents */}
        <div className="bg-[#F7F8FA] border border-[#E4E6EB] rounded-lg p-6 mb-12">
          <h2 className="text-[20px] font-semibold text-[#1A1A1A] mb-4">
            Table of Contents
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <a
                href="#data-preparation"
                className="block text-[#2962FF] hover:underline"
              >
                1. Data Preparation & Cleaning
              </a>
              <a
                href="#dashboards"
                className="block text-[#2962FF] hover:underline"
              >
                2. Dashboard Creation
              </a>
              <a
                href="#dax-formulas"
                className="block text-[#2962FF] hover:underline"
              >
                3. DAX Formula Equivalents
              </a>
              <a
                href="#visuals"
                className="block text-[#2962FF] hover:underline"
              >
                4. Building Visuals
              </a>
            </div>
            <div className="space-y-2">
              <a
                href="#data-model"
                className="block text-[#2962FF] hover:underline"
              >
                5. Data Model Structure
              </a>
              <a
                href="#upload-guide"
                className="block text-[#2962FF] hover:underline"
              >
                6. File Upload Guide
              </a>
              <a
                href="#refresh"
                className="block text-[#2962FF] hover:underline"
              >
                7. Data Refresh & Updates
              </a>
              <a
                href="#publishing"
                className="block text-[#2962FF] hover:underline"
              >
                8. Publishing & Sharing
              </a>
            </div>
          </div>
        </div>

        {/* Section 1: Data Preparation */}
        <section id="data-preparation" className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Database className="text-[#2962FF]" size={24} />
            <h2 className="text-[24px] font-semibold text-[#1A1A1A]">
              1️⃣ Clean & Prepare the Data
            </h2>
          </div>

          <div className="bg-white border border-[#E8E9EF] rounded-lg p-6 mb-6">
            <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
              Automated Data Processing
            </h3>
            <p className="text-[14px] text-[#4B4E59] mb-4">
              Our system automatically handles the following data cleaning
              operations:
            </p>
            <ul className="space-y-2 text-[14px] text-[#4B4E59]">
              <li className="flex items-start space-x-2">
                <span className="text-[#35B777] font-bold">✓</span>
                <span>Combines all datasets with intelligent matching</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#35B777] font-bold">✓</span>
                <span>Removes duplicates based on phone number</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#35B777] font-bold">✓</span>
                <span>
                  Standardizes phone numbers to consistent format (XXX-XXX-XXXX)
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#35B777] font-bold">✓</span>
                <span>Unifies column names across different data sources</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#35B777] font-bold">✓</span>
                <span>Auto-generates unique Lead IDs and Call IDs</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#35B777] font-bold">✓</span>
                <span>Creates lookup relationships between tables</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#FFF3E0] border border-[#FFB74D] rounded-lg p-6">
            <h4 className="text-[16px] font-medium text-[#E65100] mb-2">
              Data Relationship Diagram
            </h4>
            <div className="text-[12px] text-[#BF360C] font-mono">
              <pre>{`
Leads Table (Primary)
├── unique_id (Primary Key)
├── phone_number (Deduplicated)
├── source, campaign, status, quality
└── name, email, cost, date_created

Calls Table
├── call_id (Primary Key)  
├── lead_unique_id → Leads.unique_id
├── agent_name, duration, outcome
└── attempt_type, phone_number, date_created

Sales Table  
├── sale_id (Primary Key)
├── lead_unique_id → Leads.unique_id
├── deal_value, commission, agent_name
└── sale_date, product_service, payment_status

Tasks Table
├── task_id (Primary Key)
├── title, description, status, category
└── assignee, due_date, priority

Campaigns Table
├── campaign_name (Primary Key)
├── platform, budget, spent
└── impressions, clicks, conversions
              `}</pre>
            </div>
          </div>
        </section>

        {/* Section 2: Dashboards */}
        <section id="dashboards" className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <BarChart3 className="text-[#2962FF]" size={24} />
            <h2 className="text-[24px] font-semibold text-[#1A1A1A]">
              2️⃣ Dashboard Creation
            </h2>
          </div>

          {/* Lead Generation Dashboard */}
          <div className="bg-white border border-[#E8E9EF] rounded-lg p-6 mb-6">
            <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
              A. Lead Generation & Marketing Dashboard
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-[14px] font-semibold text-[#8F93A1] mb-2">
                  KEY METRICS
                </h4>
                <ul className="space-y-1 text-[13px] text-[#4B4E59]">
                  <li>• Total leads (auto-calculated)</li>
                  <li>• Unique leads (deduplicated count)</li>
                  <li>• Leads per source (Meta, Google, etc.)</li>
                  <li>• Daily & weekly trends</li>
                  <li>• Campaign performance</li>
                  <li>• Cost per lead calculation</li>
                  <li>• Lead quality scoring</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] font-semibold text-[8F93A1] mb-2">
                  INTERACTIVE FILTERS
                </h4>
                <ul className="space-y-1 text-[13px] text-[4B4E59]">
                  <li>• Date range picker</li>
                  <li>• Platform filter</li>
                  <li>• Campaign filter</li>
                  <li>• Source filter</li>
                  <li>• Status filter</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sales Dashboard */}
          <div className="bg-white border border-[#E8E9EF] rounded-lg p-6 mb-6">
            <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
              B. Sales / Conversion Dashboard
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-[14px] font-semibold text-[#8F93A1] mb-2">
                  CONVERSION FUNNEL
                </h4>
                <ul className="space-y-1 text-[13px] text-[#4B4E59]">
                  <li>• Leads → Contacted → Qualified → Converted</li>
                  <li>• Conversion rate calculations</li>
                  <li>• Average time to conversion</li>
                  <li>• Sales by source breakdown</li>
                  <li>• Revenue KPIs</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] font-semibold text-[#8F93A1] mb-2">
                  REVENUE TRACKING
                </h4>
                <ul className="space-y-1 text-[13px] text-[#4B4E59]">
                  <li>• Total revenue calculation</li>
                  <li>• Average deal size</li>
                  <li>• Month-over-month comparison</li>
                  <li>• Commission tracking</li>
                  <li>• Payment status monitoring</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Call Performance Dashboard */}
          <div className="bg-white border border-[#E8E9EF] rounded-lg p-6 mb-6">
            <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
              C. Call Log & Performance Dashboard
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-[14px] font-semibold text-[#8F93A1] mb-2">
                  CALL METRICS
                </h4>
                <ul className="space-y-1 text-[13px] text-[#4B4E59]">
                  <li>• Total call attempts</li>
                  <li>• Connection rate percentage</li>
                  <li>• Average call duration</li>
                  <li>• First attempt vs follow-ups</li>
                  <li>• Calls per hour/day tracking</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] font-semibold text-[#8F93A1] mb-2">
                  AGENT PERFORMANCE
                </h4>
                <ul className="space-y-1 text-[13px] text-[#4B4E59]">
                  <li>• Agent-wise performance</li>
                  <li>• Connected vs not connected</li>
                  <li>• Outcome distribution</li>
                  <li>• Leads contacted at least once</li>
                  <li>• Performance scoring</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Project Management Dashboard */}
          <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
            <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
              D. Project Management Dashboard
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-[14px] font-semibold text-[#8F93A1] mb-2">
                  TASK TRACKING
                </h4>
                <ul className="space-y-1 text-[13px] text-[#4B4E59]">
                  <li>• Tasks completed vs pending</li>
                  <li>• Productivity per day</li>
                  <li>• Task categories breakdown</li>
                  <li>• Workload distribution</li>
                  <li>• Timeline visualization</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[14px] font-semibold text-[#8F93A1] mb-2">
                  TEAM EFFICIENCY
                </h4>
                <ul className="space-y-1 text-[13px] text-[#4B4E59]">
                  <li>• Performance score calculation</li>
                  <li>• Completion rate tracking</li>
                  <li>• Team member workload</li>
                  <li>• Priority-based organization</li>
                  <li>• Due date monitoring</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: DAX Formulas */}
        <section id="dax-formulas" className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Settings className="text-[#2962FF]" size={24} />
            <h2 className="text-[24px] font-semibold text-[#1A1A1A]">
              3️⃣ DAX Formula Equivalents
            </h2>
          </div>

          <div className="bg-white border border-[#E8E9EF] rounded-lg p-6 mb-6">
            <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
              Essential DAX Measures (SQL Implementation)
            </h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-2">
                  📊 Lead Metrics
                </h4>
                <div className="bg-[#F5F6F9] p-4 rounded-lg">
                  <div className="text-[12px] font-mono text-[#333]">
                    <div className="mb-2">
                      <span className="text-[#E65100]">-- Total Leads</span>
                    </div>
                    <div className="mb-4">SELECT COUNT(*) FROM leads</div>

                    <div className="mb-2">
                      <span className="text-[#E65100]">-- Unique Leads</span>
                    </div>
                    <div className="mb-4">
                      SELECT COUNT(DISTINCT phone_number) FROM leads
                    </div>

                    <div className="mb-2">
                      <span className="text-[#E65100]">-- Cost Per Lead</span>
                    </div>
                    <div className="mb-4">
                      SELECT ROUND(SUM(cost) / COUNT(*), 2) AS cost_per_lead
                      FROM leads
                    </div>

                    <div className="mb-2">
                      <span className="text-[#E65100]">-- Conversion Rate</span>
                    </div>
                    <div>
                      SELECT ROUND((COUNT(*) FILTER (WHERE status = 'Converted')
                      * 100.0) / COUNT(*), 1) AS conversion_rate FROM leads
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-2">
                  💰 Sales Metrics
                </h4>
                <div className="bg-[#F5F6F9] p-4 rounded-lg">
                  <div className="text-[12px] font-mono text-[#333]">
                    <div className="mb-2">
                      <span className="text-[#E65100]">-- Total Revenue</span>
                    </div>
                    <div className="mb-4">
                      SELECT SUM(deal_value) FROM sales
                    </div>

                    <div className="mb-2">
                      <span className="text-[#E65100]">
                        -- Average Deal Size
                      </span>
                    </div>
                    <div className="mb-4">
                      SELECT ROUND(AVG(deal_value), 2) FROM sales
                    </div>

                    <div className="mb-2">
                      <span className="text-[#E65100]">-- Monthly Revenue</span>
                    </div>
                    <div>
                      SELECT DATE_TRUNC('month', sale_date) as month,
                      SUM(deal_value) as revenue FROM sales GROUP BY month
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-2">
                  📞 Call Metrics
                </h4>
                <div className="bg-[#F5F6F9] p-4 rounded-lg">
                  <div className="text-[12px] font-mono text-[#333]">
                    <div className="mb-2">
                      <span className="text-[#E65100]">-- Connection Rate</span>
                    </div>
                    <div className="mb-4">
                      SELECT ROUND((COUNT(*) FILTER (WHERE outcome =
                      'Connected') * 100.0) / COUNT(*), 1) FROM calls
                    </div>

                    <div className="mb-2">
                      <span className="text-[#E65100]">
                        -- Average Duration
                      </span>
                    </div>
                    <div className="mb-4">
                      SELECT ROUND(AVG(duration), 0) FROM calls WHERE outcome =
                      'Connected'
                    </div>

                    <div className="mb-2">
                      <span className="text-[#E65100]">
                        -- Attempts per Lead
                      </span>
                    </div>
                    <div>
                      SELECT ROUND(COUNT(*) * 1.0 / COUNT(DISTINCT
                      lead_unique_id), 1) FROM calls
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-2">
                  📋 Task Metrics
                </h4>
                <div className="bg-[#F5F6F9] p-4 rounded-lg">
                  <div className="text-[12px] font-mono text-[#333]">
                    <div className="mb-2">
                      <span className="text-[#E65100]">-- Completion Rate</span>
                    </div>
                    <div className="mb-4">
                      SELECT ROUND((COUNT(*) FILTER (WHERE status = 'Completed')
                      * 100.0) / COUNT(*), 1) FROM tasks
                    </div>

                    <div className="mb-2">
                      <span className="text-[#E65100]">-- Team Efficiency</span>
                    </div>
                    <div>
                      SELECT assignee, COUNT(*) as total, COUNT(*) FILTER (WHERE
                      status = 'Completed') as completed FROM tasks GROUP BY
                      assignee
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#E8F5E8] border border-[#4CAF50] rounded-lg p-6">
            <h4 className="text-[16px] font-medium text-[#2E7D32] mb-2">
              💡 Pro Tip: Time Intelligence
            </h4>
            <p className="text-[14px] text-[#1B5E20] mb-3">
              Our system automatically handles time-based calculations. Here's
              how to create month-over-month comparisons:
            </p>
            <div className="bg-white p-3 rounded text-[12px] font-mono text-[#333]">
              <div className="mb-2">
                <span className="text-[#E65100]">
                  -- Month-over-Month Growth
                </span>
              </div>
              <div>WITH monthly_data AS (</div>
              <div>
                &nbsp;&nbsp;SELECT DATE_TRUNC('month', date_created) as month,
                COUNT(*) as leads
              </div>
              <div>&nbsp;&nbsp;FROM leads GROUP BY month</div>
              <div>)</div>
              <div>
                SELECT month, leads, LAG(leads) OVER (ORDER BY month) as
                previous_month
              </div>
              <div>FROM monthly_data</div>
            </div>
          </div>
        </section>

        {/* Section 4: File Upload Guide */}
        <section id="upload-guide" className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Upload className="text-[#2962FF]" size={24} />
            <h2 className="text-[24px] font-semibold text-[#1A1A1A]">
              4️⃣ File Upload Guide
            </h2>
          </div>

          <div className="bg-white border border-[#E8E9EF] rounded-lg p-6 mb-6">
            <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
              Supported Data Formats
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {/* Leads Data */}
              <div className="border border-[#E4E6EB] rounded-lg p-4">
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-3">
                  📊 Meta Leads / CRM Data
                </h4>
                <div className="text-[12px] font-mono bg-[#F5F6F9] p-3 rounded mb-3">
                  {`[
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
]`}
                </div>
                <p className="text-[13px] text-[#8F93A1]">
                  <strong>Required fields:</strong> phone, source <br />
                  <strong>Optional fields:</strong> name, email, campaign,
                  status, cost, quality, date
                </p>
              </div>

              {/* Calls Data */}
              <div className="border border-[#E4E6EB] rounded-lg p-4">
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-3">
                  📞 RingCentral Call Logs
                </h4>
                <div className="text-[12px] font-mono bg-[#F5F6F9] p-3 rounded mb-3">
                  {`[
  {
    "phone_number": "555-0123",
    "agent": "John Doe", 
    "duration": 245,
    "outcome": "Connected",
    "date": "2024-11-01",
    "type": "First"
  }
]`}
                </div>
                <p className="text-[13px] text-[#8F93A1]">
                  <strong>Required fields:</strong> agent, outcome <br />
                  <strong>Optional fields:</strong> phone_number, duration,
                  date, type, notes
                </p>
              </div>

              {/* Sales Data */}
              <div className="border border-[#E4E6EB] rounded-lg p-4">
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-3">
                  💰 Sales & Conversion Data
                </h4>
                <div className="text-[12px] font-mono bg-[#F5F6F9] p-3 rounded mb-3">
                  {`[
  {
    "phone_number": "555-0123",
    "agent": "John Doe",
    "value": 1250.00,
    "date": "2024-11-01", 
    "product": "Premium Service",
    "status": "Paid"
  }
]`}
                </div>
                <p className="text-[13px] text-[#8F93A1]">
                  <strong>Required fields:</strong> value, date <br />
                  <strong>Optional fields:</strong> phone_number, agent,
                  product, status, commission
                </p>
              </div>

              {/* Tasks Data */}
              <div className="border border-[#E4E6EB] rounded-lg p-4">
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-3">
                  📋 Task Management Data
                </h4>
                <div className="text-[12px] font-mono bg-[#F5F6F9] p-3 rounded mb-3">
                  {`[
  {
    "title": "Follow up with leads",
    "status": "Completed",
    "category": "Sales", 
    "assignee": "John Doe",
    "priority": "High"
  }
]`}
                </div>
                <p className="text-[13px] text-[#8F93A1]">
                  <strong>Required fields:</strong> title <br />
                  <strong>Optional fields:</strong> status, category, assignee,
                  priority, due_date, description
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#FFF3E0] border border-[#FFB74D] rounded-lg p-6">
            <h4 className="text-[16px] font-medium text-[#E65100] mb-3">
              📝 Step-by-Step Upload Process
            </h4>
            <ol className="space-y-2 text-[14px] text-[#BF360C]">
              <li>1. Click "Upload Data" button in the sidebar</li>
              <li>
                2. Select your data type (Leads, Calls, Sales, Tasks, Campaigns)
              </li>
              <li>
                3. Paste your JSON data or click "Use Sample Data" to see format
              </li>
              <li>4. Click "Upload Data" to process</li>
              <li>
                5. System automatically deduplicates and creates relationships
              </li>
              <li>6. Dashboard refreshes with your new data</li>
            </ol>
          </div>
        </section>

        {/* Section 5: Data Model */}
        <section id="data-model" className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Eye className="text-[#2962FF]" size={24} />
            <h2 className="text-[24px] font-semibold text-[#1A1A1A]">
              5️⃣ Data Model Explanation
            </h2>
          </div>

          <div className="bg-white border border-[#E8E9EF] rounded-lg p-6 mb-6">
            <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
              Relationship Architecture
            </h3>
            <div className="grid grid-cols-1 gap-6">
              <div className="border border-[#E4E6EB] rounded-lg p-4">
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-3">
                  🔑 Primary Key Relationships
                </h4>
                <div className="space-y-3 text-[13px] text-[#4B4E59]">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 bg-[#2962FF] rounded-full"></span>
                    <span>
                      <strong>Leads Table:</strong> Central hub with unique_id
                      as primary key
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 bg-[#35B777] rounded-full"></span>
                    <span>
                      <strong>Calls → Leads:</strong> Links via lead_unique_id
                      and phone_number matching
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 bg-[#FF9500] rounded-full"></span>
                    <span>
                      <strong>Sales → Leads:</strong> Links via lead_unique_id
                      for conversion tracking
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 bg-[#F2524F] rounded-full"></span>
                    <span>
                      <strong>Campaigns:</strong> Standalone table linked by
                      campaign name
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 bg-[#8E44AD] rounded-full"></span>
                    <span>
                      <strong>Tasks:</strong> Independent project management
                      tracking
                    </span>
                  </div>
                </div>
              </div>

              <div className="border border-[#E4E6EB] rounded-lg p-4">
                <h4 className="text-[14px] font-semibold text-[#2962FF] mb-3">
                  🔄 Automated Data Processing
                </h4>
                <ul className="space-y-2 text-[13px] text-[#4B4E59]">
                  <li className="flex items-start space-x-2">
                    <span className="text-[#35B777] font-bold">✓</span>
                    <span>
                      <strong>Phone Number Standardization:</strong>{" "}
                      Auto-formats to XXX-XXX-XXXX
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#35B777] font-bold">✓</span>
                    <span>
                      <strong>Duplicate Detection:</strong> Uses phone number as
                      deduplication key
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#35B777] font-bold">✓</span>
                    <span>
                      <strong>Auto-ID Generation:</strong> Creates unique IDs
                      when not provided
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#35B777] font-bold">✓</span>
                    <span>
                      <strong>Relationship Matching:</strong> Links calls and
                      sales to leads automatically
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-[#35B777] font-bold">✓</span>
                    <span>
                      <strong>Data Validation:</strong> Ensures required fields
                      and data types
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#E3F2FD] border border-[#42A5F5] rounded-lg p-6">
            <h4 className="text-[16px] font-medium text-[#0D47A1] mb-3">
              📊 Performance Optimizations
            </h4>
            <div className="grid grid-cols-2 gap-4 text-[13px] text-[#1565C0]">
              <div>
                <strong>Database Indexes:</strong>
                <ul className="mt-1 space-y-1">
                  <li>• Phone number index for fast lookups</li>
                  <li>• Date indexes for time-based filtering</li>
                  <li>• Source and agent indexes</li>
                </ul>
              </div>
              <div>
                <strong>Query Optimization:</strong>
                <ul className="mt-1 space-y-1">
                  <li>• Aggregated KPI calculations</li>
                  <li>• Efficient JOIN operations</li>
                  <li>• Cached dashboard queries</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Refresh & Publishing */}
        <section id="refresh" className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Download className="text-[#2962FF]" size={24} />
            <h2 className="text-[24px] font-semibold text-[#1A1A1A]">
              6️⃣ Data Refresh & Publishing
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
              <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
                🔄 Data Refresh Options
              </h3>
              <ul className="space-y-3 text-[14px] text-[#4B4E59]">
                <li className="flex items-start space-x-2">
                  <span className="text-[#2962FF] font-bold">1.</span>
                  <div>
                    <strong>Manual Refresh:</strong>
                    <br />
                    Click "Refresh Data" button to update all dashboards
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#2962FF] font-bold">2.</span>
                  <div>
                    <strong>Auto-Refresh:</strong>
                    <br />
                    Dashboard shows "Last updated" timestamp
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#2962FF] font-bold">3.</span>
                  <div>
                    <strong>Real-time Updates:</strong>
                    <br />
                    New data uploads automatically refresh views
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
              <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
                🌐 Publishing & Sharing
              </h3>
              <ul className="space-y-3 text-[14px] text-[#4B4E59]">
                <li className="flex items-start space-x-2">
                  <span className="text-[#35B777] font-bold">✓</span>
                  <div>
                    <strong>Web Access:</strong>
                    <br />
                    Dashboard automatically available at your domain
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#35B777] font-bold">✓</span>
                  <div>
                    <strong>Export Reports:</strong>
                    <br />
                    Click "Export Report" for PDF/Excel downloads
                  </div>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#35B777] font-bold">✓</span>
                  <div>
                    <strong>Team Sharing:</strong>
                    <br />
                    Share dashboard URL for team collaboration
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* APIs & Integration */}
        <div className="bg-[#F7F8FA] border border-[#E4E6EB] rounded-lg p-6 mb-12">
          <h3 className="text-[18px] font-medium text-[#1A1A1A] mb-4">
            🔗 API Endpoints Available
          </h3>
          <div className="grid grid-cols-2 gap-6 text-[13px]">
            <div>
              <h4 className="font-semibold text-[#2962FF] mb-2">
                Data Retrieval:
              </h4>
              <ul className="space-y-1 font-mono text-[#333]">
                <li>GET /api/analytics/leads</li>
                <li>GET /api/analytics/calls</li>
                <li>GET /api/analytics/sales</li>
                <li>GET /api/analytics/tasks</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[#2962FF] mb-2">
                Data Upload:
              </h4>
              <ul className="space-y-1 font-mono text-[#333]">
                <li>POST /api/analytics/upload</li>
                <li>POST /api/analytics/leads</li>
                <li>POST /api/analytics/calls</li>
                <li>POST /api/analytics/sales</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <div className="bg-gradient-to-r from-[#2962FF] to-[#1E4FBF] text-white rounded-lg p-8 text-center">
          <h3 className="text-[24px] font-semibold mb-4">
            🚀 Ready to Get Started?
          </h3>
          <p className="text-[16px] text-blue-100 mb-6">
            You now have everything you need to build powerful analytics
            dashboards.
            <br />
            Upload your Excel data and start generating insights immediately!
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="/"
              className="bg-white text-[#2962FF] px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              Go to Dashboard
            </a>
            <button className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:bg-opacity-10 transition-colors">
              Download Sample Files
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
