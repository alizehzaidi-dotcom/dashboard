export function AgentPerformance({ callsData }) {
  const agents = ["John Doe", "Jane Smith", "Mike Johnson"];
  const colors = ["#2962FF", "#35B777", "#FF9500"];

  return (
    <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
      <h3 className="text-[14px] font-medium text-[#1A1A1A] mb-4">
        Agent Performance
      </h3>
      <div className="space-y-4">
        {agents.map((agent, index) => {
          const agentCalls = callsData.filter((call) => call.agent === agent);
          const connectedCalls = agentCalls.filter(
            (call) => call.outcome === "Connected",
          );
          const connectionRate =
            agentCalls.length > 0
              ? ((connectedCalls.length / agentCalls.length) * 100).toFixed(1)
              : 0;

          return (
            <div key={agent} className="border border-[#E4E6EB] rounded-lg p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[12px] font-medium text-[#1A1A1A]">
                  {agent}
                </span>
                <span className="text-[10px] text-[#35B777]">
                  {connectionRate}% connected
                </span>
              </div>
              <div className="flex justify-between text-[10px] text-[#8F93A1] mb-2">
                <span>{agentCalls.length} calls</span>
                <span>{connectedCalls.length} connected</span>
              </div>
              <div className="w-full h-2 bg-[#E4E6EB] rounded-full">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${connectionRate}%`,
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
