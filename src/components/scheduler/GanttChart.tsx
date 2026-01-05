import { GanttBlock } from "@/utils/roundRobinScheduler";

interface GanttChartProps {
  ganttChart: GanttBlock[];
  totalTime: number;
}

const colorClasses = [
  "bg-muted/30", // idle
  "bg-process-1",
  "bg-process-2",
  "bg-process-3",
  "bg-process-4",
  "bg-process-5",
  "bg-process-6",
];

export function GanttChart({ ganttChart, totalTime }: GanttChartProps) {
  if (ganttChart.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="font-display text-sm">Run simulation to see Gantt Chart</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 overflow-x-auto">
      <div className="flex min-w-max">
        {ganttChart.map((block, index) => {
          const width = ((block.endTime - block.startTime) / totalTime) * 100;
          const minWidth = Math.max(width, 8);
          
          return (
            <div
              key={`${block.processId}-${index}`}
              className="flex flex-col items-center animate-gantt-block origin-left"
              style={{ 
                width: `${minWidth}%`,
                animationDelay: `${index * 100}ms`
              }}
            >
              <div
                className={`w-full h-12 ${colorClasses[block.color]} border border-glass-border/50 flex items-center justify-center font-display font-semibold text-sm transition-all duration-200 hover:scale-105 hover:z-10 relative
                  ${block.color === 0 ? 'text-muted-foreground' : 'text-primary-foreground'}
                  ${index === 0 ? 'rounded-l-lg' : ''}
                  ${index === ganttChart.length - 1 ? 'rounded-r-lg' : ''}
                `}
              >
                {block.processName}
              </div>
              <div className="flex justify-between w-full text-xs text-muted-foreground font-mono mt-1 px-1">
                {index === 0 && <span>{block.startTime}</span>}
                <span className="ml-auto">{block.endTime}</span>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Timeline */}
      <div className="h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent rounded-full" />
    </div>
  );
}
