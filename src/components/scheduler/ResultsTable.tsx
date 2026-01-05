import { Process } from "@/utils/roundRobinScheduler";

interface ResultsTableProps {
  processes: Process[];
  averageWaitingTime: number;
  averageTurnaroundTime: number;
}

const colorClasses = [
  "bg-process-1",
  "bg-process-2",
  "bg-process-3",
  "bg-process-4",
  "bg-process-5",
  "bg-process-6",
];

export function ResultsTable({ 
  processes, 
  averageWaitingTime, 
  averageTurnaroundTime 
}: ResultsTableProps) {
  if (processes.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="font-display text-sm">Run simulation to see results</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Process Results */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-glass-border">
              <th className="text-left py-3 px-4 font-display text-sm text-muted-foreground">Process</th>
              <th className="text-center py-3 px-4 font-display text-sm text-muted-foreground">AT</th>
              <th className="text-center py-3 px-4 font-display text-sm text-muted-foreground">BT</th>
              <th className="text-center py-3 px-4 font-display text-sm text-muted-foreground">CT</th>
              <th className="text-center py-3 px-4 font-display text-sm text-muted-foreground">TAT</th>
              <th className="text-center py-3 px-4 font-display text-sm text-muted-foreground">WT</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((process, index) => (
              <tr 
                key={process.id} 
                className="border-b border-glass-border/50 hover:bg-muted/20 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${colorClasses[(process.color - 1) % 6]}`} />
                    <span className="font-display font-semibold">{process.name}</span>
                  </div>
                </td>
                <td className="text-center py-3 px-4 font-mono text-muted-foreground">{process.arrivalTime}</td>
                <td className="text-center py-3 px-4 font-mono text-muted-foreground">{process.burstTime}</td>
                <td className="text-center py-3 px-4 font-mono text-foreground">{process.completionTime}</td>
                <td className="text-center py-3 px-4 font-mono text-primary">{process.turnaroundTime}</td>
                <td className="text-center py-3 px-4 font-mono text-cyan">{process.waitingTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Averages */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
          <p className="text-xs text-muted-foreground font-display mb-1">Average Turnaround Time</p>
          <p className="text-2xl font-display font-bold text-primary">
            {averageTurnaroundTime.toFixed(2)}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-cyan/10 border border-cyan/20">
          <p className="text-xs text-muted-foreground font-display mb-1">Average Waiting Time</p>
          <p className="text-2xl font-display font-bold text-cyan">
            {averageWaitingTime.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span><strong>AT</strong> = Arrival Time</span>
        <span><strong>BT</strong> = Burst Time</span>
        <span><strong>CT</strong> = Completion Time</span>
        <span><strong>TAT</strong> = Turnaround Time</span>
        <span><strong>WT</strong> = Waiting Time</span>
      </div>
    </div>
  );
}
