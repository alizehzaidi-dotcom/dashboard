import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const agent = searchParams.get("agent");
    const outcome = searchParams.get("outcome");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");

    let query = `
      SELECT c.*, l.name as lead_name, l.source as lead_source 
      FROM calls c 
      LEFT JOIN leads l ON c.lead_unique_id = l.unique_id 
      WHERE 1=1
    `;
    const params = [];
    let paramIndex = 1;

    if (agent) {
      query += ` AND c.agent_name = $${paramIndex}`;
      params.push(agent);
      paramIndex++;
    }

    if (outcome) {
      query += ` AND c.outcome = $${paramIndex}`;
      params.push(outcome);
      paramIndex++;
    }

    if (dateFrom) {
      query += ` AND c.date_created >= $${paramIndex}`;
      params.push(dateFrom);
      paramIndex++;
    }

    if (dateTo) {
      query += ` AND c.date_created <= $${paramIndex}`;
      params.push(dateTo);
      paramIndex++;
    }

    query += " ORDER BY c.date_created DESC";

    const calls = await sql(query, params);

    // Calculate KPIs
    const totalCalls = calls.length;
    const connectedCalls = calls.filter(
      (call) => call.outcome === "Connected",
    ).length;
    const connectionRate =
      totalCalls > 0 ? ((connectedCalls / totalCalls) * 100).toFixed(1) : 0;
    const avgDuration =
      calls.length > 0
        ? Math.round(
            calls.reduce((sum, call) => sum + (call.duration || 0), 0) /
              calls.length,
          )
        : 0;
    const followUps = calls.filter(
      (call) => call.attempt_type === "Follow-up",
    ).length;

    // Agent performance
    const agentPerformance = calls.reduce((acc, call) => {
      const agent = call.agent_name;
      if (!acc[agent]) {
        acc[agent] = { total: 0, connected: 0, totalDuration: 0 };
      }
      acc[agent].total++;
      if (call.outcome === "Connected") {
        acc[agent].connected++;
        acc[agent].totalDuration += call.duration || 0;
      }
      return acc;
    }, {});

    // Outcome distribution
    const outcomeData = calls.reduce((acc, call) => {
      const outcome = call.outcome;
      acc[outcome] = (acc[outcome] || 0) + 1;
      return acc;
    }, {});

    return Response.json({
      success: true,
      data: {
        calls,
        kpis: {
          totalCalls,
          connectedCalls,
          connectionRate: parseFloat(connectionRate),
          avgDuration,
          followUps,
        },
        agentPerformance,
        outcomeData,
      },
    });
  } catch (error) {
    console.error("Error fetching calls:", error);
    return Response.json(
      { error: "Failed to fetch calls data" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const { calls } = await request.json();

    if (!Array.isArray(calls)) {
      return Response.json(
        { error: "Calls must be an array" },
        { status: 400 },
      );
    }

    const insertedCalls = [];

    for (const call of calls) {
      const {
        call_id,
        lead_unique_id,
        agent_name,
        duration = 0,
        outcome,
        date_created,
        attempt_type = "First",
        phone_number,
        notes,
      } = call;

      if (!call_id || !agent_name || !outcome || !date_created) {
        continue; // Skip invalid calls
      }

      try {
        const result = await sql`
          INSERT INTO calls (call_id, lead_unique_id, agent_name, duration, outcome, date_created, attempt_type, phone_number, notes)
          VALUES (${call_id}, ${lead_unique_id}, ${agent_name}, ${duration}, ${outcome}, ${date_created}, ${attempt_type}, ${phone_number}, ${notes})
          ON CONFLICT (call_id) DO UPDATE SET
            duration = EXCLUDED.duration,
            outcome = EXCLUDED.outcome,
            attempt_type = EXCLUDED.attempt_type,
            notes = EXCLUDED.notes
          RETURNING *
        `;

        if (result.length > 0) {
          insertedCalls.push(result[0]);
        }
      } catch (error) {
        console.error("Error inserting call:", error);
        continue;
      }
    }

    return Response.json({
      success: true,
      message: `Successfully processed ${insertedCalls.length} calls`,
      data: insertedCalls,
    });
  } catch (error) {
    console.error("Error creating calls:", error);
    return Response.json({ error: "Failed to create calls" }, { status: 500 });
  }
}
