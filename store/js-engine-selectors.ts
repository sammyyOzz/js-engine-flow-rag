import { createSelector } from '@reduxjs/toolkit';
import { RootState } from ".";

export const selectCallStack = (root: RootState) => root.jsEngine.present.callStack;
export const selectConsoleLogs = (root: RootState) => root.jsEngine.present.consoleLogs;
export const selectSourceCode = (root: RootState) => root.jsEngine.present.sourceCode;

const selectCurrentIndex = (root: RootState) => root.jsEngine.present.currentIndex;
const selectExecutionSteps = (root: RootState) => root.jsEngine.present.executionSteps;

const selectNextIndex = createSelector(
  [selectCurrentIndex],
  (currentIndex) => currentIndex + 1
);

export const selectCurrentStep = createSelector(
  [selectCurrentIndex, selectExecutionSteps],
  (currentIndex, executionSteps) => 
    currentIndex > -1 ? executionSteps[currentIndex] : null
);

export const selectNextStep = createSelector(
  [selectNextIndex, selectExecutionSteps],
  (nextIndex, executionSteps) => 
    (nextIndex > -1 && nextIndex < executionSteps.length) ? executionSteps[nextIndex] : null
);

export const selectHighlightLocation = createSelector(
  [selectCurrentStep],
  (step) => step?.node?.loc || null
);

export const selectCanStepForward = createSelector(
  [selectCurrentIndex, selectExecutionSteps],
  (currentIndex, executionSteps) => 
    !!executionSteps.length && currentIndex < executionSteps.length - 1
);

export const selectCanStepBackward = createSelector(
  [selectCurrentIndex, selectExecutionSteps],
  (currentIndex, executionSteps) => 
    !!executionSteps.length && currentIndex + 1 > 0
);