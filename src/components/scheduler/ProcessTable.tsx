import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Process } from "@/utils/roundRobinScheduler";

interface ProcessTableProps {
  processes: Omit<Process, 'remainingTime' | 'waitingTime' | 'turnaroundTime' | 'completionTime'>[];
  onRemoveProcess: (id: string) => void;
}

const colorClasses = [
  "bg-process-1",
  "bg-process-2", 
  "bg-process-3",
  "bg-process-4",
  "bg-process-5",
  "bg-process-6",
];

export function ProcessTable({ processes, onRemoveProcess }: ProcessTableProps) {
  if (processes.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-muted/30 flex items-center justify-center">
          <span className="text-3xl">📋</span>
        </div>
        <p className="font-display text-sm">No processes added</p>
        <p className="text-sm mt-1">Add processes to begin scheduling</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {processes.map((process, index) => (
        <div
          key={process.id}
          className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-glass-border hover:border-primary/30 transition-all duration-200 animate-slide-in group"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-center gap-3">
            <div 
              className={`w-3 h-3 rounded-full ${colorClasses[index % 6]}`}
            />
            <span className="font-display font-semibold text-foreground">
              {process.name}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              <span className="font-mono">AT: {process.arrivalTime}</span>
              <span className="mx-2">|</span>
              <span className="font-mono">BT: {process.burstTime}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onRemoveProcess(process.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
