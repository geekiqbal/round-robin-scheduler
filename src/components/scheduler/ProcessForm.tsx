import { useState } from "react";
import { Plus, Clock, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ProcessFormProps {
  onAddProcess: (name: string, arrivalTime: number, burstTime: number) => void;
  processCount: number;
}

export function ProcessForm({ onAddProcess, processCount }: ProcessFormProps) {
  const [arrivalTime, setArrivalTime] = useState("");
  const [burstTime, setBurstTime] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const arrival = parseInt(arrivalTime);
    const burst = parseInt(burstTime);
    
    if (isNaN(arrival) || isNaN(burst) || arrival < 0 || burst <= 0) {
      return;
    }
    
    const processName = `P${processCount + 1}`;
    onAddProcess(processName, arrival, burst);
    setArrivalTime("");
    setBurstTime("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="arrivalTime" className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            Arrival Time
          </Label>
          <Input
            id="arrivalTime"
            type="number"
            min="0"
            placeholder="0"
            value={arrivalTime}
            onChange={(e) => setArrivalTime(e.target.value)}
            className="bg-muted/50 border-glass-border focus:border-primary/50 font-mono"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="burstTime" className="flex items-center gap-2 text-muted-foreground">
            <Timer className="w-4 h-4" />
            Burst Time
          </Label>
          <Input
            id="burstTime"
            type="number"
            min="1"
            placeholder="1"
            value={burstTime}
            onChange={(e) => setBurstTime(e.target.value)}
            className="bg-muted/50 border-glass-border focus:border-primary/50 font-mono"
          />
        </div>
      </div>
      <Button 
        type="submit" 
        variant="glow" 
        className="w-full font-display"
        disabled={!arrivalTime || !burstTime}
      >
        <Plus className="w-4 h-4" />
        Add Process P{processCount + 1}
      </Button>
    </form>
  );
}
