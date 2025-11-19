import { RootState } from ".";

export const selectCallStack = (root: RootState) => root.jsEngine.present.callStack;
export const selectConsoleLogs = (root: RootState) => root.jsEngine.present.consoleLogs;
export const selectHighlightLocation = (root: RootState) => root.jsEngine.present.highlightLocation;
export const selectSourceCode = (root: RootState) => root.jsEngine.present.sourceCode;

export const selectCanUndo = (root: RootState) => root.jsEngine.past.length;
export const selectCanRedo = (root: RootState) => root.jsEngine.future.length;