import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const agent = searchParams.get("agent");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");
    const paymentStatus = searchParams.get("paymentStatus");

    let query = `
      SELECT s.*, l.name as lead_name, l.source as lead_source, l.campaign 
      FROM sales s 
      LEFT JOIN leads l ON s.lead_unique_id = l.unique_id 
      WHERE 1=1
    `;
    const params = [];
    let paramIndex = 1;

    if (agent) {
      query += ` AND s.agent_name = $${paramIndex}`;
      params.push(agent);
      paramIndex++;
    }

    if (dateFrom) {
      query += ` AND s.sale_date >= $${paramIndex}`;
      params.push(dateFrom);
      paramIndex++;
    }

    if (dateTo) {
      query += ` AND s.sale_date <= $${paramIndex}`;
      params.push(dateTo);
      paramIndex++;
    }

    if (paymentStatus) {
      query += ` AND s.payment_status = $${paramIndex}`;
      params.push(paymentStatus);
      paramIndex++;
    }

    query += " ORDER BY s.sale_date DESC";

    const sales = await sql(query, params);

    // Calculate Revenue KPIs
    const totalSales = sales.length;
    const totalRevenue = sales.reduce(
      (sum, sale) => sum + parseFloat(sale.deal_value || 0),
      0,
    );
    const paidRevenue = sales
      .filter((sale) => sale.payment_status === "Paid")
      .reduce((sum, sale) => sum + parseFloat(sale.deal_value || 0), 0);
    const pendingRevenue = totalRevenue - paidRevenue;
    const avgDealSize =
      totalSales > 0 ? (totalRevenue / totalSales).toFixed(2) : 0;
    const totalCommission = sales.reduce(
      (sum, sale) => sum + parseFloat(sale.commission || 0),
      0,
    );

    // Sales by source
    const sourceRevenue = sales.reduce((acc, sale) => {
      const source = sale.lead_source || "Unknown";
      if (!acc[source]) {
        acc[source] = { count: 0, revenue: 0 };
      }
      acc[source].count++;
      acc[source].revenue += parseFloat(sale.deal_value || 0);
      return acc;
    }, {});

    // Agent performance
    const agentPerformance = sales.reduce((acc, sale) => {
      const agent = sale.agent_name || "Unknown";
      if (!acc[agent]) {
        acc[agent] = { sales: 0, revenue: 0, commission: 0 };
      }
      acc[agent].sales++;
      acc[agent].revenue += parseFloat(sale.deal_value || 0);
      acc[agent].commission += parseFloat(sale.commission || 0);
      return acc;
    }, {});

    // Monthly revenue trend (simplified)
    const monthlyRevenue = sales.reduce((acc, sale) => {
      const month = sale.sale_date.substring(0, 7); // YYYY-MM
      acc[month] = (acc[month] || 0) + parseFloat(sale.deal_value || 0);
      return acc;
    }, {});

    return Response.json({
      success: true,
      data: {
        sales,
        kpis: {
          totalSales,
          totalRevenue,
          paidRevenue,
          pendingRevenue,
          avgDealSize: parseFloat(avgDealSize),
          totalCommission,
        },
        sourceRevenue,
        agentPerformance,
        monthlyRevenue,
      },
    });
  } catch (error) {
    console.error("Error fetching sales:", error);
    return Response.json(
      { error: "Failed to fetch sales data" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const { sales } = await request.json();

    if (!Array.isArray(sales)) {
      return Response.json(
        { error: "Sales must be an array" },
        { status: 400 },
      );
    }

    const insertedSales = [];

    for (const sale of sales) {
      const {
        sale_id,
        lead_unique_id,
        agent_name,
        deal_value,
        commission,
        sale_date,
        product_service,
        payment_status = "Pending",
      } = sale;

      if (!sale_id || !deal_value || !sale_date) {
        continue; // Skip invalid sales
      }

      try {
        const result = await sql`
          INSERT INTO sales (sale_id, lead_unique_id, agent_name, deal_value, commission, sale_date, product_service, payment_status)
          VALUES (${sale_id}, ${lead_unique_id}, ${agent_name}, ${deal_value}, ${commission}, ${sale_date}, ${product_service}, ${payment_status})
          ON CONFLICT (sale_id) DO UPDATE SET
            lead_unique_id = EXCLUDED.lead_unique_id,
            agent_name = EXCLUDED.agent_name,
            deal_value = EXCLUDED.deal_value,
            commission = EXCLUDED.commission,
            product_service = EXCLUDED.product_service,
            payment_status = EXCLUDED.payment_status
          RETURNING *
        `;

        if (result.length > 0) {
          insertedSales.push(result[0]);
        }
      } catch (error) {
        console.error("Error inserting sale:", error);
        continue;
      }
    }

    return Response.json({
      success: true,
      message: `Successfully processed ${insertedSales.length} sales`,
      data: insertedSales,
    });
  } catch (error) {
    console.error("Error creating sales:", error);
    return Response.json({ error: "Failed to create sales" }, { status: 500 });
  }
}
