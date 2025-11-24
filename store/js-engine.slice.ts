import { simpleCode } from '@/constants/code-samples';
import { ICallStackItem, IConsoleLog, IExecutionStep } from '@/types/js-engine'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface InitialState {
  sourceCode: string;
  executionSteps: IExecutionStep[];
  callStack: ICallStackItem[];
  consoleLogs: IConsoleLog[];
  currentIndex: number;
}

const initialState: InitialState = {
  sourceCode: simpleCode,
  executionSteps: [],
  callStack: [],
  consoleLogs: [],
  currentIndex: -1,
}

export const jsEngineSlice = createSlice({
  name: 'js-engine',
  initialState,
  reducers: {
    setSourceCode(state, action: PayloadAction<string>) {
      state.sourceCode = action.payload;
    },

    setExecutionSteps(state, action: PayloadAction<IExecutionStep[]>) {
      state.executionSteps = action.payload;
    },

    // ========================================================================================
    // call stack
    // ========================================================================================

    addToCallStack(state, action: PayloadAction<ICallStackItem>) {
      state.callStack.push(action.payload)
    },

    removeFromCallStack(state) {
      state.callStack.pop();
    },

    // ========================================================================================
    // console
    // ========================================================================================

    addToConsoleLog(state, action: PayloadAction<IConsoleLog>) {
      state.consoleLogs.push(action.payload)
    },

    removeFromConsoleLog(state) {
      state.consoleLogs.pop();
    },

    // =======================================================================================

    stepForward(state) {
      if (state.currentIndex < state.executionSteps.length - 1) {
        state.currentIndex++
      }
    }
  },
})

export const {
  setSourceCode,
  setExecutionSteps,
  addToCallStack,
  removeFromCallStack,
  addToConsoleLog,
  removeFromConsoleLog,
  stepForward
} = jsEngineSlice.actions

export default jsEngineSlice.reducer