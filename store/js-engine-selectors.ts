import { RootState } from ".";

export const selectCallStack = (root: RootState) => root.jsEngine.callStack;
export const selectConsoleLogs = (root: RootState) => root.jsEngine.consoleLogs;
