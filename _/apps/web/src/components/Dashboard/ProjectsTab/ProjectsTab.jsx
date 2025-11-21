import { FileText, Target, TrendingUp, Star } from "lucide-react";
import { KPICard } from "../KPICard";
import { TaskCategories } from "./TaskCategories";
import { TeamWorkload } from "./TeamWorkload";

export function ProjectsTab({ kpis, tasksData }) {
  return (
    <div className="space-y-6">
      {/* Project KPIs */}
      <div className="grid grid-cols-4 gap-6">
        <KPICard
          title="Total Tasks"
          value={kpis.totalTasks}
          subtitle="All project tasks"
          trend="neutral"
          icon={FileText}
          color="#2962FF"
        />
        <KPICard
          title="Completed"
          value={kpis.completedTasks}
          subtitle="Tasks finished"
          trend="positive"
          icon={Target}
          color="#35B777"
        />
        <KPICard
          title="Completion Rate"
          value={`${kpis.taskCompletionRate}%`}
          subtitle="Tasks completed on time"
          trend="positive"
          icon={TrendingUp}
          color="#35B777"
        />
        <KPICard
          title="Team Efficiency"
          value="94%"
          subtitle="Overall productivity score"
          trend="positive"
          icon={Star}
          color="#FF9500"
        />
      </div>

      {/* Task Management */}
      <div className="grid grid-cols-2 gap-6">
        <TaskCategories tasksData={tasksData} totalTasks={kpis.totalTasks} />
        <TeamWorkload tasksData={tasksData} />
      </div>
    </div>
  );
}
