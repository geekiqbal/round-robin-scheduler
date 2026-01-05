import { useState, useCallback } from "react";
import { Play, RotateCcw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "./Header";
import { ProcessForm } from "./ProcessForm";
import { ProcessTable } from "./ProcessTable";
import { TimeQuantumInput } from "./TimeQuantumInput";
import { GanttChart } from "./GanttChart";
import { ResultsTable } from "./ResultsTable";
import { roundRobinScheduler, Process, SchedulerResult } from "@/utils/roundRobinScheduler";

type InputProcess = Omit<Process, 'remainingTime' | 'waitingTime' | 'turnaroundTime' | 'completionTime'>;

export function SchedulerDashboard() {
  const [processes, setProcesses] = useState<InputProcess[]>([]);
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [result, setResult] = useState<SchedulerResult | null>(null);

  const handleAddProcess = useCallback((name: string, arrivalTime: number, burstTime: number) => {
    const newProcess: InputProcess = {
      id: `process-${Date.now()}`,
      name,
      arrivalTime,
      burstTime,
      color: (processes.length % 6) + 1,
    };
    setProcesses(prev => [...prev, newProcess]);
    setResult(null); // Clear results when adding new process
  }, [processes.length]);

  const handleRemoveProcess = useCallback((id: string) => {
    setProcesses(prev => prev.filter(p => p.id !== id));
    setResult(null);
  }, []);

  const handleRunSimulation = useCallback(() => {
    if (processes.length === 0) return;
    const simulationResult = roundRobinScheduler(processes, timeQuantum);
    setResult(simulationResult);
  }, [processes, timeQuantum]);

  const handleReset = useCallback(() => {
    setProcesses([]);
    setResult(null);
    setTimeQuantum(2);
  }, []);

  const loadPreset = useCallback(() => {
    const presetProcesses: InputProcess[] = [
      { id: 'p1', name: 'P1', arrivalTime: 0, burstTime: 5, color: 1 },
      { id: 'p2', name: 'P2', arrivalTime: 1, burstTime: 3, color: 2 },
      { id: 'p3', name: 'P3', arrivalTime: 2, burstTime: 8, color: 3 },
      { id: 'p4', name: 'P4', arrivalTime: 3, burstTime: 6, color: 4 },
    ];
    setProcesses(presetProcesses);
    setTimeQuantum(2);
    setResult(null);
  }, []);

  return (
    <div className="min-h-screen px-4 py-6 md:px-8 max-w-7xl mx-auto">
      <Header />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Left Column - Input */}
        <div className="lg:col-span-1 space-y-6">
          {/* Time Quantum */}
          <TimeQuantumInput value={timeQuantum} onChange={setTimeQuantum} />
          
          {/* Add Process Form */}
          <div className="glass-card p-6 rounded-xl animate-fade-in" style={{ animationDelay: '150ms' }}>
            <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Add Process
            </h3>
            <ProcessForm 
              onAddProcess={handleAddProcess} 
              processCount={processes.length}
            />
          </div>

          {/* Process Queue */}
          <div className="glass-card p-6 rounded-xl animate-fade-in" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-foreground">
                Process Queue
              </h3>
              <Button 
                variant="glass" 
                size="sm" 
                onClick={loadPreset}
                className="text-xs"
              >
                Load Preset
              </Button>
            </div>
            <ProcessTable 
              processes={processes} 
              onRemoveProcess={handleRemoveProcess}
            />
          </div>
        </div>

        {/* Right Column - Results */}
        <div className="lg:col-span-2 space-y-6">
          {/* Action Buttons */}
          <div className="flex gap-4 animate-fade-in" style={{ animationDelay: '250ms' }}>
            <Button 
              variant="glow" 
              size="lg" 
              onClick={handleRunSimulation}
              disabled={processes.length === 0}
              className="flex-1 font-display"
            >
              <Play className="w-5 h-5" />
              Run Simulation
            </Button>
            <Button 
              variant="glass" 
              size="lg" 
              onClick={handleReset}
              className="font-display"
            >
              <RotateCcw className="w-5 h-5" />
              Reset
            </Button>
          </div>

          {/* Gantt Chart */}
          <div className="glass-card p-6 rounded-xl animate-fade-in" style={{ animationDelay: '300ms' }}>
            <h3 className="font-display font-semibold text-foreground mb-4">
              Gantt Chart
            </h3>
            <GanttChart 
              ganttChart={result?.ganttChart || []} 
              totalTime={result?.totalTime || 0}
            />
          </div>

          {/* Results Table */}
          <div className="glass-card p-6 rounded-xl animate-fade-in" style={{ animationDelay: '350ms' }}>
            <h3 className="font-display font-semibold text-foreground mb-4">
              Scheduling Results
            </h3>
            <ResultsTable 
              processes={result?.processes || []}
              averageWaitingTime={result?.averageWaitingTime || 0}
              averageTurnaroundTime={result?.averageTurnaroundTime || 0}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 mt-12 text-muted-foreground text-sm font-display">
        <p>Round Robin CPU Scheduling Algorithm • Built with React</p>
      </footer>
    </div>
  );
}
