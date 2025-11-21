import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const source = searchParams.get("source");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");
    const status = searchParams.get("status");

    let query = "SELECT * FROM leads WHERE 1=1";
    const params = [];
    let paramIndex = 1;

    if (source) {
      query += ` AND source = $${paramIndex}`;
      params.push(source);
      paramIndex++;
    }

    if (dateFrom) {
      query += ` AND date_created >= $${paramIndex}`;
      params.push(dateFrom);
      paramIndex++;
    }

    if (dateTo) {
      query += ` AND date_created <= $${paramIndex}`;
      params.push(dateTo);
      paramIndex++;
    }

    if (status) {
      query += ` AND status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    query += " ORDER BY date_created DESC";

    const leads = await sql(query, params);

    // Calculate KPIs
    const totalLeads = leads.length;
    const uniqueLeads = new Set(leads.map((lead) => lead.phone_number)).size;
    const conversions = leads.filter(
      (lead) => lead.status === "Converted",
    ).length;
    const conversionRate =
      totalLeads > 0 ? ((conversions / totalLeads) * 100).toFixed(1) : 0;
    const totalCost = leads.reduce(
      (sum, lead) => sum + parseFloat(lead.cost || 0),
      0,
    );
    const costPerLead =
      totalLeads > 0 ? (totalCost / totalLeads).toFixed(2) : 0;

    // Group by source
    const sourceData = leads.reduce((acc, lead) => {
      const source = lead.source;
      if (!acc[source]) {
        acc[source] = { count: 0, cost: 0, conversions: 0 };
      }
      acc[source].count++;
      acc[source].cost += parseFloat(lead.cost || 0);
      if (lead.status === "Converted") {
        acc[source].conversions++;
      }
      return acc;
    }, {});

    // Group by campaign
    const campaignData = leads.reduce((acc, lead) => {
      const campaign = lead.campaign || "Unknown";
      if (!acc[campaign]) {
        acc[campaign] = { leads: 0, conversions: 0, cost: 0 };
      }
      acc[campaign].leads++;
      acc[campaign].cost += parseFloat(lead.cost || 0);
      if (lead.status === "Converted") {
        acc[campaign].conversions++;
      }
      return acc;
    }, {});

    return Response.json({
      success: true,
      data: {
        leads,
        kpis: {
          totalLeads,
          uniqueLeads,
          conversions,
          conversionRate: parseFloat(conversionRate),
          totalCost,
          costPerLead: parseFloat(costPerLead),
        },
        sourceData,
        campaignData,
      },
    });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return Response.json(
      { error: "Failed to fetch leads data" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const { leads } = await request.json();

    if (!Array.isArray(leads)) {
      return Response.json(
        { error: "Leads must be an array" },
        { status: 400 },
      );
    }

    const insertedLeads = [];

    for (const lead of leads) {
      const {
        unique_id,
        source,
        phone_number,
        campaign,
        date_created,
        status = "New",
        cost = 0,
        quality = "Medium",
        email,
        name,
      } = lead;

      if (!unique_id || !source || !phone_number || !date_created) {
        continue; // Skip invalid leads
      }

      try {
        // Insert or update lead (handle duplicates by phone number)
        const result = await sql`
          INSERT INTO leads (unique_id, source, phone_number, campaign, date_created, status, cost, quality, email, name)
          VALUES (${unique_id}, ${source}, ${phone_number}, ${campaign}, ${date_created}, ${status}, ${cost}, ${quality}, ${email}, ${name})
          ON CONFLICT (unique_id) DO UPDATE SET
            source = EXCLUDED.source,
            campaign = EXCLUDED.campaign,
            status = EXCLUDED.status,
            cost = EXCLUDED.cost,
            quality = EXCLUDED.quality,
            email = EXCLUDED.email,
            name = EXCLUDED.name,
            updated_at = NOW()
          RETURNING *
        `;

        if (result.length > 0) {
          insertedLeads.push(result[0]);
        }
      } catch (error) {
        console.error("Error inserting lead:", error);
        continue;
      }
    }

    return Response.json({
      success: true,
      message: `Successfully processed ${insertedLeads.length} leads`,
      data: insertedLeads,
    });
  } catch (error) {
    console.error("Error creating leads:", error);
    return Response.json({ error: "Failed to create leads" }, { status: 500 });
  }
}
