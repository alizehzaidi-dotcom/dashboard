import sql from "@/app/api/utils/sql";

// Helper function to standardize phone numbers
function standardizePhoneNumber(phone) {
  if (!phone) return null;

  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, "");

  // Handle US phone numbers
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  } else if (digits.length === 11 && digits.startsWith("1")) {
    return `${digits.slice(1, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
  }

  return phone; // Return original if can't standardize
}

// Helper function to generate unique lead ID
function generateLeadId() {
  return (
    "L" +
    Date.now().toString().slice(-8) +
    Math.random().toString(36).substr(2, 3).toUpperCase()
  );
}

// Helper function to generate unique call ID
function generateCallId() {
  return (
    "C" +
    Date.now().toString().slice(-8) +
    Math.random().toString(36).substr(2, 3).toUpperCase()
  );
}

// Helper function to clean and process lead data
function processLeadData(rawData) {
  return rawData
    .map((row) => {
      const phone = standardizePhoneNumber(
        row.phone || row.phone_number || row.Phone || row["Phone Number"],
      );

      return {
        unique_id: row.unique_id || row.id || generateLeadId(),
        source: row.source || row.Source || "Unknown",
        phone_number: phone,
        campaign: row.campaign || row.Campaign || "Unknown",
        date_created:
          row.date_created ||
          row.date ||
          row.Date ||
          new Date().toISOString().split("T")[0],
        status: row.status || row.Status || "New",
        cost: parseFloat(row.cost || row.Cost || 0),
        quality: row.quality || row.Quality || "Medium",
        email: row.email || row.Email || null,
        name:
          row.name ||
          row.Name ||
          `${row.first_name || ""} ${row.last_name || ""}`.trim() ||
          null,
      };
    })
    .filter((lead) => lead.phone_number); // Filter out leads without phone numbers
}

// Helper function to process call data
function processCallData(rawData) {
  return rawData.map((row) => ({
    call_id: row.call_id || row.id || generateCallId(),
    lead_unique_id: row.lead_unique_id || row.lead_id || null,
    agent_name: row.agent_name || row.agent || row.Agent || "Unknown",
    duration: parseInt(row.duration || row.Duration || 0),
    outcome: row.outcome || row.Outcome || row.status || "Unknown",
    date_created:
      row.date_created ||
      row.date ||
      row.Date ||
      new Date().toISOString().split("T")[0],
    attempt_type: row.attempt_type || row.type || "First",
    phone_number: standardizePhoneNumber(
      row.phone_number || row.phone || row.Phone,
    ),
    notes: row.notes || row.Notes || null,
  }));
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { dataType, data, options = {} } = body;

    if (!dataType || !data || !Array.isArray(data)) {
      return Response.json(
        {
          error: "Invalid request. Expected dataType and data array.",
        },
        { status: 400 },
      );
    }

    let processedData = [];
    let insertResults = { success: 0, failed: 0, duplicates: 0 };

    switch (dataType.toLowerCase()) {
      case "leads":
      case "meta_leads":
        processedData = processLeadData(data);

        // Deduplicate by phone number if requested
        if (options.deduplicateByPhone) {
          const phoneMap = new Map();
          processedData = processedData.filter((lead) => {
            if (phoneMap.has(lead.phone_number)) {
              insertResults.duplicates++;
              return false;
            }
            phoneMap.set(lead.phone_number, true);
            return true;
          });
        }

        // Insert leads into database
        for (const lead of processedData) {
          try {
            await sql`
              INSERT INTO leads (unique_id, source, phone_number, campaign, date_created, status, cost, quality, email, name)
              VALUES (${lead.unique_id}, ${lead.source}, ${lead.phone_number}, ${lead.campaign}, ${lead.date_created}, ${lead.status}, ${lead.cost}, ${lead.quality}, ${lead.email}, ${lead.name})
              ON CONFLICT (unique_id) DO UPDATE SET
                source = EXCLUDED.source,
                campaign = EXCLUDED.campaign,
                status = EXCLUDED.status,
                cost = EXCLUDED.cost,
                quality = EXCLUDED.quality,
                email = EXCLUDED.email,
                name = EXCLUDED.name,
                updated_at = NOW()
            `;
            insertResults.success++;
          } catch (error) {
            console.error("Error inserting lead:", error);
            insertResults.failed++;
          }
        }
        break;

      case "calls":
      case "ringcentral_calls":
        processedData = processCallData(data);

        // Insert calls into database
        for (const call of processedData) {
          try {
            // Try to match call to lead by phone number if lead_unique_id not provided
            if (!call.lead_unique_id && call.phone_number) {
              const matchingLead = await sql`
                SELECT unique_id FROM leads WHERE phone_number = ${call.phone_number} LIMIT 1
              `;
              if (matchingLead.length > 0) {
                call.lead_unique_id = matchingLead[0].unique_id;
              }
            }

            await sql`
              INSERT INTO calls (call_id, lead_unique_id, agent_name, duration, outcome, date_created, attempt_type, phone_number, notes)
              VALUES (${call.call_id}, ${call.lead_unique_id}, ${call.agent_name}, ${call.duration}, ${call.outcome}, ${call.date_created}, ${call.attempt_type}, ${call.phone_number}, ${call.notes})
              ON CONFLICT (call_id) DO UPDATE SET
                duration = EXCLUDED.duration,
                outcome = EXCLUDED.outcome,
                attempt_type = EXCLUDED.attempt_type,
                notes = EXCLUDED.notes
            `;
            insertResults.success++;
          } catch (error) {
            console.error("Error inserting call:", error);
            insertResults.failed++;
          }
        }
        break;

      case "tasks":
        for (const task of data) {
          try {
            const taskData = {
              task_id:
                task.task_id ||
                task.id ||
                `T${Date.now()}${Math.random().toString(36).substr(2, 3)}`,
              title: task.title || task.Title || "Untitled Task",
              description: task.description || task.Description || null,
              status: task.status || task.Status || "Pending",
              category: task.category || task.Category || null,
              priority: task.priority || task.Priority || "Medium",
              assignee: task.assignee || task.Assignee || null,
              due_date: task.due_date || task["Due Date"] || null,
              completed_date:
                task.completed_date || task["Completed Date"] || null,
            };

            await sql`
              INSERT INTO tasks (task_id, title, description, status, category, priority, assignee, due_date, completed_date)
              VALUES (${taskData.task_id}, ${taskData.title}, ${taskData.description}, ${taskData.status}, ${taskData.category}, ${taskData.priority}, ${taskData.assignee}, ${taskData.due_date}, ${taskData.completed_date})
              ON CONFLICT (task_id) DO UPDATE SET
                title = EXCLUDED.title,
                description = EXCLUDED.description,
                status = EXCLUDED.status,
                category = EXCLUDED.category,
                priority = EXCLUDED.priority,
                assignee = EXCLUDED.assignee,
                due_date = EXCLUDED.due_date,
                completed_date = EXCLUDED.completed_date
            `;
            insertResults.success++;
          } catch (error) {
            console.error("Error inserting task:", error);
            insertResults.failed++;
          }
        }
        break;

      case "sales":
        for (const sale of data) {
          try {
            const saleData = {
              sale_id:
                sale.sale_id ||
                sale.id ||
                `S${Date.now()}${Math.random().toString(36).substr(2, 3)}`,
              lead_unique_id: sale.lead_unique_id || sale.lead_id || null,
              agent_name: sale.agent_name || sale.agent || sale.Agent || null,
              deal_value: parseFloat(
                sale.deal_value || sale.value || sale.Value || 0,
              ),
              commission: parseFloat(sale.commission || sale.Commission || 0),
              sale_date:
                sale.sale_date ||
                sale.date ||
                sale.Date ||
                new Date().toISOString().split("T")[0],
              product_service:
                sale.product_service || sale.product || sale.Product || null,
              payment_status: sale.payment_status || sale.status || "Pending",
            };

            // Try to match sale to lead by phone number if lead_unique_id not provided
            if (!saleData.lead_unique_id && sale.phone_number) {
              const matchingLead = await sql`
                SELECT unique_id FROM leads WHERE phone_number = ${standardizePhoneNumber(sale.phone_number)} LIMIT 1
              `;
              if (matchingLead.length > 0) {
                saleData.lead_unique_id = matchingLead[0].unique_id;
              }
            }

            await sql`
              INSERT INTO sales (sale_id, lead_unique_id, agent_name, deal_value, commission, sale_date, product_service, payment_status)
              VALUES (${saleData.sale_id}, ${saleData.lead_unique_id}, ${saleData.agent_name}, ${saleData.deal_value}, ${saleData.commission}, ${saleData.sale_date}, ${saleData.product_service}, ${saleData.payment_status})
              ON CONFLICT (sale_id) DO UPDATE SET
                lead_unique_id = EXCLUDED.lead_unique_id,
                agent_name = EXCLUDED.agent_name,
                deal_value = EXCLUDED.deal_value,
                commission = EXCLUDED.commission,
                product_service = EXCLUDED.product_service,
                payment_status = EXCLUDED.payment_status
            `;
            insertResults.success++;
          } catch (error) {
            console.error("Error inserting sale:", error);
            insertResults.failed++;
          }
        }
        break;

      case "campaigns":
        for (const campaign of data) {
          try {
            const campaignData = {
              campaign_name:
                campaign.campaign_name ||
                campaign.name ||
                campaign.Name ||
                "Untitled Campaign",
              platform: campaign.platform || campaign.Platform || "Unknown",
              start_date: campaign.start_date || campaign["Start Date"] || null,
              end_date: campaign.end_date || campaign["End Date"] || null,
              budget: parseFloat(campaign.budget || campaign.Budget || 0),
              spent: parseFloat(campaign.spent || campaign.Spent || 0),
              impressions: parseInt(
                campaign.impressions || campaign.Impressions || 0,
              ),
              clicks: parseInt(campaign.clicks || campaign.Clicks || 0),
              conversions: parseInt(
                campaign.conversions || campaign.Conversions || 0,
              ),
            };

            await sql`
              INSERT INTO campaigns (campaign_name, platform, start_date, end_date, budget, spent, impressions, clicks, conversions)
              VALUES (${campaignData.campaign_name}, ${campaignData.platform}, ${campaignData.start_date}, ${campaignData.end_date}, ${campaignData.budget}, ${campaignData.spent}, ${campaignData.impressions}, ${campaignData.clicks}, ${campaignData.conversions})
              ON CONFLICT (campaign_name) DO UPDATE SET
                platform = EXCLUDED.platform,
                start_date = EXCLUDED.start_date,
                end_date = EXCLUDED.end_date,
                budget = EXCLUDED.budget,
                spent = EXCLUDED.spent,
                impressions = EXCLUDED.impressions,
                clicks = EXCLUDED.clicks,
                conversions = EXCLUDED.conversions
            `;
            insertResults.success++;
          } catch (error) {
            console.error("Error inserting campaign:", error);
            insertResults.failed++;
          }
        }
        break;

      default:
        return Response.json(
          {
            error: `Unsupported data type: ${dataType}. Supported types: leads, calls, tasks, sales, campaigns`,
          },
          { status: 400 },
        );
    }

    return Response.json({
      success: true,
      message: `Data upload completed for ${dataType}`,
      results: {
        totalProcessed: data.length,
        successfulInserts: insertResults.success,
        failedInserts: insertResults.failed,
        duplicatesSkipped: insertResults.duplicates,
      },
    });
  } catch (error) {
    console.error("Error processing upload:", error);
    return Response.json(
      {
        error: "Failed to process uploaded data",
        details: error.message,
      },
      { status: 500 },
    );
  }
}
