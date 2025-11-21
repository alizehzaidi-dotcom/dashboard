import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const assignee = searchParams.get("assignee");
    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");

    let query = "SELECT * FROM tasks WHERE 1=1";
    const params = [];
    let paramIndex = 1;

    if (assignee) {
      query += ` AND assignee = $${paramIndex}`;
      params.push(assignee);
      paramIndex++;
    }

    if (status) {
      query += ` AND status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    if (category) {
      query += ` AND category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    if (dateFrom) {
      query += ` AND created_at >= $${paramIndex}`;
      params.push(dateFrom);
      paramIndex++;
    }

    if (dateTo) {
      query += ` AND created_at <= $${paramIndex}`;
      params.push(dateTo);
      paramIndex++;
    }

    query += " ORDER BY created_at DESC";

    const tasks = await sql(query, params);

    // Calculate KPIs
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(
      (task) => task.status === "Completed",
    ).length;
    const inProgressTasks = tasks.filter(
      (task) => task.status === "In Progress",
    ).length;
    const pendingTasks = tasks.filter(
      (task) => task.status === "Pending",
    ).length;
    const completionRate =
      totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0;

    // Category breakdown
    const categoryData = tasks.reduce((acc, task) => {
      const category = task.category || "Uncategorized";
      if (!acc[category]) {
        acc[category] = { total: 0, completed: 0, pending: 0, inProgress: 0 };
      }
      acc[category].total++;
      if (task.status === "Completed") acc[category].completed++;
      if (task.status === "Pending") acc[category].pending++;
      if (task.status === "In Progress") acc[category].inProgress++;
      return acc;
    }, {});

    // Team workload
    const teamWorkload = tasks.reduce((acc, task) => {
      const assignee = task.assignee || "Unassigned";
      if (!acc[assignee]) {
        acc[assignee] = { total: 0, completed: 0, pending: 0, inProgress: 0 };
      }
      acc[assignee].total++;
      if (task.status === "Completed") acc[assignee].completed++;
      if (task.status === "Pending") acc[assignee].pending++;
      if (task.status === "In Progress") acc[assignee].inProgress++;
      return acc;
    }, {});

    return Response.json({
      success: true,
      data: {
        tasks,
        kpis: {
          totalTasks,
          completedTasks,
          inProgressTasks,
          pendingTasks,
          completionRate: parseFloat(completionRate),
        },
        categoryData,
        teamWorkload,
      },
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return Response.json(
      { error: "Failed to fetch tasks data" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const { tasks } = await request.json();

    if (!Array.isArray(tasks)) {
      return Response.json(
        { error: "Tasks must be an array" },
        { status: 400 },
      );
    }

    const insertedTasks = [];

    for (const task of tasks) {
      const {
        task_id,
        title,
        description,
        status = "Pending",
        category,
        priority = "Medium",
        assignee,
        due_date,
        completed_date,
      } = task;

      if (!task_id || !title) {
        continue; // Skip invalid tasks
      }

      try {
        const result = await sql`
          INSERT INTO tasks (task_id, title, description, status, category, priority, assignee, due_date, completed_date)
          VALUES (${task_id}, ${title}, ${description}, ${status}, ${category}, ${priority}, ${assignee}, ${due_date}, ${completed_date})
          ON CONFLICT (task_id) DO UPDATE SET
            title = EXCLUDED.title,
            description = EXCLUDED.description,
            status = EXCLUDED.status,
            category = EXCLUDED.category,
            priority = EXCLUDED.priority,
            assignee = EXCLUDED.assignee,
            due_date = EXCLUDED.due_date,
            completed_date = EXCLUDED.completed_date
          RETURNING *
        `;

        if (result.length > 0) {
          insertedTasks.push(result[0]);
        }
      } catch (error) {
        console.error("Error inserting task:", error);
        continue;
      }
    }

    return Response.json({
      success: true,
      message: `Successfully processed ${insertedTasks.length} tasks`,
      data: insertedTasks,
    });
  } catch (error) {
    console.error("Error creating tasks:", error);
    return Response.json({ error: "Failed to create tasks" }, { status: 500 });
  }
}
