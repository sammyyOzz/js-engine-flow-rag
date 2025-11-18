import { ICallStackItem, IConsoleLog } from '@/types/js-engine'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface InitialState {
  callStack: ICallStackItem[],
  consoleLogs: IConsoleLog[]
}

const initialState: InitialState = {
  callStack: [],
  consoleLogs: [],
}

export const jsEngineSlice = createSlice({
  name: 'js-engine',
  initialState,
  reducers: {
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
  addToCallStack,
  removeFromCallStack,
  addToConsoleLog,
  removeFromConsoleLog,
} = jsEngineSlice.actions

export default jsEngineSlice.reducer