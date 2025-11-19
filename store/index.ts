import { configureStore } from '@reduxjs/toolkit'
import jsEngineReducer from './js-engine.slice'
import undoable from 'redux-undo';
import { batchGroupBy } from './batch-group-by';

export const store = configureStore({
  reducer: {
    jsEngine: undoable(jsEngineReducer, {
      groupBy: batchGroupBy.init([]),
    }),
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch