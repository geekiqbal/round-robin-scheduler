import { RotateCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface TimeQuantumInputProps {
  value: number;
  onChange: (value: number) => void;
}

export function TimeQuantumInput({ value, onChange }: TimeQuantumInputProps) {
  return (
    <div className="glass-card p-6 rounded-xl animate-fade-in" style={{ animationDelay: '100ms' }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
          <RotateCw className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground">Time Quantum</h3>
          <p className="text-xs text-muted-foreground">CPU time slice duration</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Input
          type="number"
          min="1"
          value={value}
          onChange={(e) => onChange(Math.max(1, parseInt(e.target.value) || 1))}
          className="bg-muted/50 border-glass-border focus:border-primary/50 font-mono text-lg text-center w-24"
        />
        <span className="text-muted-foreground text-sm">time units</span>
      </div>
    </div>
  );
}
