export interface Process {
  id: string;
  name: string;
  arrivalTime: number;
  burstTime: number;
  remainingTime: number;
  waitingTime: number;
  turnaroundTime: number;
  completionTime: number;
  color: number;
}

export interface GanttBlock {
  processId: string;
  processName: string;
  startTime: number;
  endTime: number;
  color: number;
}

export interface SchedulerResult {
  ganttChart: GanttBlock[];
  processes: Process[];
  averageWaitingTime: number;
  averageTurnaroundTime: number;
  totalTime: number;
}

export function roundRobinScheduler(
  inputProcesses: Omit<Process, 'remainingTime' | 'waitingTime' | 'turnaroundTime' | 'completionTime'>[],
  timeQuantum: number
): SchedulerResult {
  if (inputProcesses.length === 0 || timeQuantum <= 0) {
    return {
      ganttChart: [],
      processes: [],
      averageWaitingTime: 0,
      averageTurnaroundTime: 0,
      totalTime: 0,
    };
  }

  // Initialize processes with remaining time and metrics
  const processes: Process[] = inputProcesses
    .map((p, index) => ({
      ...p,
      remainingTime: p.burstTime,
      waitingTime: 0,
      turnaroundTime: 0,
      completionTime: 0,
      color: (index % 6) + 1,
    }))
    .sort((a, b) => a.arrivalTime - b.arrivalTime);

  const ganttChart: GanttBlock[] = [];
  const readyQueue: Process[] = [];
  let currentTime = 0;
  let completedCount = 0;
  const n = processes.length;

  // Track which processes have been added to queue
  const addedToQueue = new Set<string>();

  // Start with the first process
  if (processes.length > 0) {
    currentTime = processes[0].arrivalTime;
  }

  // Add processes that have arrived at currentTime
  for (const p of processes) {
    if (p.arrivalTime <= currentTime && !addedToQueue.has(p.id)) {
      readyQueue.push(p);
      addedToQueue.add(p.id);
    }
  }

  while (completedCount < n) {
    if (readyQueue.length === 0) {
      // CPU is idle, find next arriving process
      const nextProcess = processes.find(
        (p) => !addedToQueue.has(p.id) && p.arrivalTime > currentTime
      );
      if (nextProcess) {
        // Add idle block to Gantt chart
        if (ganttChart.length > 0) {
          ganttChart.push({
            processId: 'idle',
            processName: 'Idle',
            startTime: currentTime,
            endTime: nextProcess.arrivalTime,
            color: 0,
          });
        }
        currentTime = nextProcess.arrivalTime;
        // Add all processes that arrived during idle time
        for (const p of processes) {
          if (p.arrivalTime <= currentTime && !addedToQueue.has(p.id)) {
            readyQueue.push(p);
            addedToQueue.add(p.id);
          }
        }
      } else {
        break;
      }
    }

    if (readyQueue.length === 0) break;

    // Get next process from ready queue
    const currentProcess = readyQueue.shift()!;
    
    // Calculate execution time for this quantum
    const executionTime = Math.min(timeQuantum, currentProcess.remainingTime);
    const startTime = currentTime;
    const endTime = currentTime + executionTime;

    // Add to Gantt chart
    ganttChart.push({
      processId: currentProcess.id,
      processName: currentProcess.name,
      startTime,
      endTime,
      color: currentProcess.color,
    });

    // Update current time
    currentTime = endTime;

    // Update remaining time
    currentProcess.remainingTime -= executionTime;

    // Add newly arrived processes to ready queue
    for (const p of processes) {
      if (
        p.arrivalTime > startTime &&
        p.arrivalTime <= currentTime &&
        !addedToQueue.has(p.id)
      ) {
        readyQueue.push(p);
        addedToQueue.add(p.id);
      }
    }

    // Check if process is complete
    if (currentProcess.remainingTime === 0) {
      completedCount++;
      currentProcess.completionTime = currentTime;
      currentProcess.turnaroundTime = currentProcess.completionTime - currentProcess.arrivalTime;
      currentProcess.waitingTime = currentProcess.turnaroundTime - currentProcess.burstTime;
    } else {
      // Add back to ready queue
      readyQueue.push(currentProcess);
    }
  }

  // Calculate averages
  const totalWaitingTime = processes.reduce((sum, p) => sum + p.waitingTime, 0);
  const totalTurnaroundTime = processes.reduce((sum, p) => sum + p.turnaroundTime, 0);

  return {
    ganttChart,
    processes,
    averageWaitingTime: n > 0 ? totalWaitingTime / n : 0,
    averageTurnaroundTime: n > 0 ? totalTurnaroundTime / n : 0,
    totalTime: currentTime,
  };
}
