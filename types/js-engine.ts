import type { ILocation, TCodeSnippetType } from "./abstract-syntax-tree";

export interface IExecutionStep {
  node: {
    type: TCodeSnippetType;
    [anyProp: string]: any;
  };
  index: number;
  type: "ConsoleLog" | "FunctionCallEntry" | "FunctionCallExit";
  status: "pending" | "executing" | "completed";
}

export interface ICallStackItem {
  id: string;
  functionName: string;
  variables: Record<string, any>;
  executionContext?: string;
}

export interface IConsoleLog {
  message: string;
  timestamp: number;
  type: "log" | "error" | "warn" | "info";
}

export interface IExecutionState {
  currentIndex: number;
  isRunning: boolean;
  canStepForward: boolean;
  canStepBackward: boolean;
  step: IExecutionStep | null;
}