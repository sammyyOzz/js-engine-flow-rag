import { simpleCode } from '@/constants/code-samples';
import { ILocation } from '@/types/abstract-syntax-tree'
import { ICallStackItem, IConsoleLog, IExecutionStep } from '@/types/js-engine'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface InitialState {
  sourceCode: string;
  executionSteps: IExecutionStep[],
  highlightLocation: ILocation | null,
  callStack: ICallStackItem[],
  consoleLogs: IConsoleLog[]
}

const initialState: InitialState = {
  sourceCode: simpleCode,
  executionSteps: [],
  highlightLocation: null,
  callStack: [],
  consoleLogs: [],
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

    setHighlightLocation(state, action: PayloadAction<ILocation | null>) {
      state.highlightLocation = action.payload;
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
  },
})

export const {
  setSourceCode,
  setExecutionSteps,
  setHighlightLocation,
  addToCallStack,
  removeFromCallStack,
  addToConsoleLog,
  removeFromConsoleLog,
} = jsEngineSlice.actions

export default jsEngineSlice.reducer