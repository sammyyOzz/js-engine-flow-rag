import { useDispatch, useSelector } from "react-redux";
import { Button } from "./ui/button";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { addToCallStack, addToConsoleLog, setExecutionSteps } from "@/store/js-engine.slice";
import { undoLastAction } from "@/store";
import { batchGroupBy } from "@/store/batch-group-by";
import { ICallStackItem, IConsoleLog, IExecutionStep } from "@/types/js-engine";
import ASTParser from "@/utils/ast-parser";
import { selectSourceCode } from "@/store/js-engine-selectors";

const astParser = new ASTParser();

function Navbar() {
  const sourceCode = useSelector(selectSourceCode);

  const dispatch = useDispatch();
  const _setExecutionSteps = (data: IExecutionStep[]) => dispatch(setExecutionSteps(data))
  const _addToCallStack = (data: ICallStackItem) => dispatch(addToCallStack(data))
  const _addToConsoleLog = (data: IConsoleLog) => dispatch(addToConsoleLog(data))

  const handleParseClick = () => {
    try {
      const ast = astParser.parse(sourceCode);
      const executionSteps = astParser.createExecutionSteps(ast)
      _setExecutionSteps(executionSteps)
    } catch (error) {
      alert(error);
    }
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
    undoLastAction()
  }

  return (
    <div className="flex items-center h-15 pl-4 bg-black">
      <div className="flex gap-2">
        <Button variant="secondary" onClick={handleParseClick}>
          Parse
        </Button>

        <Button
          onClick={handleUndo}
          className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded"
        >
          <SkipBack size={16} />
          Step Back
        </Button>

        {/* {executionState.isRunning ? (
          <Button
            onClick={pause}
            className="flex items-center gap-1 px-3 py-2 bg-orange-600 hover:bg-orange-700 rounded"
          >
            <Pause size={16} />
            Pause
          </Button>
        ) : (
          <Button
            onClick={() => playAll(1000)}
            className="flex items-center gap-1 px-3 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded"
          >
            <Play size={16} />
            Play All
          </Button>
        )}

        <Button
          onClick={stepForward}
          className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded"
        >
          <SkipForward size={16} />
          Step Forward
        </Button>

        <Button
          onClick={reset}
          className="flex items-center gap-1 px-3 py-2 bg-red-600 hover:bg-red-700 rounded"
        >
          <RotateCcw size={16} />
          Reset
        </Button> */}
      </div>
    </div>
  );
}

export default Navbar;
