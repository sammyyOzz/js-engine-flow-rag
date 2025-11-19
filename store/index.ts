import { configureStore } from '@reduxjs/toolkit'
import jsEngineReducer from './js-engine.slice'
import undoable, { ActionCreators, excludeAction } from 'redux-undo';
import { batchGroupBy } from './batch-group-by';

export const store = configureStore({
  reducer: {
    jsEngine: undoable(jsEngineReducer, {
      groupBy: batchGroupBy.init([]),
      filter: excludeAction(["js-engine/setSourceCode", "js-engine/setExecutionSteps"])
    }),
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch;

export const undoLastAction = () => {
  store.dispatch(ActionCreators.undo());
}

export const redoLastAction = () => {
  store.dispatch(ActionCreators.redo());
}