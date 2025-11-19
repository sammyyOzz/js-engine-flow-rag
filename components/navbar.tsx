import { useDispatch } from "react-redux";
import { Button } from "./ui/button";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { addToCallStack, addToConsoleLog } from "@/store/js-engine.slice";
import { store } from "@/store";
import { ActionCreators } from "redux-undo";
import { batchGroupBy } from "@/store/batch-group-by";
import { ICallStackItem, IConsoleLog } from "@/types/js-engine";

function Navbar() {
  const dispatch = useDispatch();
  const _addToCallStack = (data: ICallStackItem) => dispatch(addToCallStack(data))
  const _addToConsoleLog = (data: IConsoleLog) => dispatch(addToConsoleLog(data))

  const handleParseClick = () => {
    // try {
    //   parseSource();
    // } catch (error) {
    //   alert(error);
    // }
  };

  const handleAddToCallStack = () => {

    batchGroupBy.start()
    
    _addToCallStack({
      id: `${Math.random()}`, 
      functionName: "testFunc",
      variables: {}
    })

    _addToCallStack({
      id: `${Math.random()}`, 
      functionName: "testFunc",
      variables: {}
    })

    _addToConsoleLog({
      type: "log",
      message: "This is a test log message.",
      timestamp: 0
    })

    batchGroupBy.end();
  }

  const handleUndo = () => {
    store.dispatch(ActionCreators.undo());
  }

  return (
    <div className="flex items-center h-15 pl-4 bg-black">
      <div className="flex gap-2">
        <Button variant="secondary" onClick={handleParseClick}>
          Parse
        </Button>

        <Button
          // onClick={stepBackward}
          // disabled={!executionState.canStepBackward}
          className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded"
        >
          <SkipBack size={16} />
          Step Back
        </Button>

        <Button
          onClick={handleAddToCallStack}
          className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded"
        >
          Add to callstack test
        </Button>

        <Button
          onClick={handleUndo}
          className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded"
        >
          undo
        </Button>

      </div>
    </div>
  );
}

export default Navbar;
