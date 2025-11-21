export function CallOutcomes({ callsData, totalCalls }) {
  const outcomes = ["Connected", "No Answer", "Busy", "Voicemail"];
  const colors = ["#35B777", "#F2524F", "#FF9500", "#8E44AD"];

  return (
    <div className="bg-white border border-[#E8E9EF] rounded-lg p-6">
      <h3 className="text-[14px] font-medium text-[#1A1A1A] mb-4">
        Call Outcomes
      </h3>
      <div className="space-y-4">
        {outcomes.map((outcome, index) => {
          const count = callsData.filter(
            (call) => call.outcome === outcome,
          ).length;
          const percentage =
            totalCalls > 0 ? ((count / totalCalls) * 100).toFixed(1) : 0;

          return (
            <div key={outcome} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colors[index] }}
                />
                <span className="text-[12px] text-[#1A1A1A]">{outcome}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-20 h-2 bg-[#E4E6EB] rounded-full">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: colors[index],
                    }}
                  />
                </div>
                <span className="text-[12px] font-medium text-[#1A1A1A] w-8">
                  {count}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
