export function TeamWorkload({ tasksData }) {
  const members = ["John Doe", "Jane Smith", "Mike Johnson", "Sarah Wilson"];
  const colors = ["#2962FF", "#35B777", "#FF9500", "#8E44AD"];

  return (
    <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
      <h3 className="text-[14px] font-medium text-[#1A1A1A] mb-4">
        Team Workload
      </h3>
      <div className="space-y-4">
        {members.map((member, index) => {
          const memberTasks = tasksData.filter(
            (task) => task.assignee === member,
          );
          const completed = memberTasks.filter(
            (task) => task.status === "Completed",
          ).length;
          const completionRate =
            memberTasks.length > 0
              ? ((completed / memberTasks.length) * 100).toFixed(1)
              : 0;

          return (
            <div
              key={member}
              className="border border-[#E4E6EB] rounded-lg p-3"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-[12px] font-medium text-[#1A1A1A]">
                  {member}
                </span>
                <span className="text-[10px] text-[#35B777]">
                  {completionRate}% done
                </span>
              </div>
              <div className="flex justify-between text-[10px] text-[#8F93A1] mb-2">
                <span>{memberTasks.length} tasks</span>
                <span>{completed} completed</span>
              </div>
              <div className="w-full h-2 bg-[#E4E6EB] rounded-full">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${completionRate}%`,
                    backgroundColor: colors[index],
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
