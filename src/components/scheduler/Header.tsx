import { Terminal } from "lucide-react";

export function Header() {
  return (
    <header className="text-center py-8 animate-fade-in">
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 glow-primary">
          <Terminal className="w-8 h-8 text-primary" />
        </div>
      </div>
      <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-3">
        <span className="gradient-text">ROUND ROBIN</span>
        <span className="text-foreground"> SCHEDULER</span>
      </h1>
      <p className="text-muted-foreground text-lg max-w-xl mx-auto">
        CPU Process Scheduling Algorithm Visualization
      </p>
    </header>
  );
}
