import { useDispatch, useSelector } from "react-redux";
import { Button } from "./ui/button";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import {
  addToCallStack,
  addToConsoleLog,
  stepForward,
  setExecutionSteps,
} from "@/store/js-engine.slice";
import { undoLastAction } from "@/store";
import { batchGroupBy } from "@/store/batch-group-by";
import { ICallStackItem, IConsoleLog, IExecutionStep } from "@/types/js-engine";
import ASTParser from "@/utils/ast-parser";
import {
  selectSourceCode,
  selectCanStepForward,
  selectCanStepBackward,
  selectNextStep,
} from "@/store/js-engine-selectors";
import { generateUniqueId } from "@/utils/generate-id";

const astParser = new ASTParser();

function Navbar() {
  const sourceCode = useSelector(selectSourceCode);
  const nextStep = useSelector(selectNextStep);
  const canStepForward = useSelector(selectCanStepForward);
  const canStepBackward = useSelector(selectCanStepBackward);
  
  // ==============================================================================
  // dispatchers
  // ==============================================================================
  const dispatch = useDispatch();

  const _setExecutionSteps = (data: IExecutionStep[]) =>
    dispatch(setExecutionSteps(data));
  const _addToCallStack = (data: ICallStackItem) =>
    dispatch(addToCallStack(data));
  const _addToConsoleLog = (data: IConsoleLog) =>
    dispatch(addToConsoleLog(data));
  const _stepForward = () => dispatch(stepForward());

  const handleParseClick = () => {
    // TODO: parsing new source code should reset the app store
    try {
      const ast = astParser.parse(sourceCode);
      const executionSteps = astParser.createExecutionSteps(ast);
      _setExecutionSteps(executionSteps);
    } catch (error) {
      alert(error);
    }
  };

  const handleUndo = () => {
    undoLastAction();
  };

  const handleExecuteStep = () => {
    if (!canStepForward) return;

    batchGroupBy.start();

    if (nextStep !== null) {

      const { node, type } = nextStep;
      const id = generateUniqueId();

      const { callee, arguments: args } = node.expression;

      // handle console logs
      if (callee.object?.name === "console") {
        const logType: IConsoleLog["type"] = callee.property?.name || "log";
        const logMessage = args.map((arg: any) => arg.value).join(" ");

        _addToConsoleLog({
          type: logType,
          message: logMessage,
          timestamp: Date.now(),
        });

        const formattedArgs: Record<string, any> = {};
        args.forEach((arg: any) => {
          formattedArgs[arg.name || arg.value] = arg.value;
        });

        _addToCallStack({
          id,
          functionName: `console.${logType}()`,
          variables: formattedArgs,
        });
      } else {
        // handle other function calls
        _addToCallStack({
          id,
          functionName: `${callee.name}()`,
          variables: {},
        });
      }
    }

    _stepForward();

    batchGroupBy.end();
  };

  return (
    <div className="flex items-center h-15 pl-4 bg-black">
      <div className="flex gap-2">
        <Button variant="secondary" onClick={handleParseClick}>
          Parse
        </Button>

        <Button
          onClick={handleUndo}
          disabled={!canStepBackward}
          className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded"
        >
          <SkipBack size={16} />
          Step Back
        </Button>

        {false ? (
          <Button
            // onClick={pause}
            disabled
            className="flex items-center gap-1 px-3 py-2 bg-orange-600 hover:bg-orange-700 rounded"
          >
            <Pause size={16} />
            Pause
          </Button>
        ) : (
          <Button
            // onClick={() => playAll(1000)}
            disabled
            className="flex items-center gap-1 px-3 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded"
          >
            <Play size={16} />
            Play All
          </Button>
        )}

        <Button
          onClick={handleExecuteStep}
          disabled={!canStepForward}
          className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded"
        >
          <SkipForward size={16} />
          Step Forward
        </Button>

        <Button
          // onClick={reset}
          disabled
          className="flex items-center gap-1 px-3 py-2 bg-red-600 hover:bg-red-700 rounded"
        >
          <RotateCcw size={16} />
          Reset
        </Button>
      </div>
    </div>
  );
}

export default Navbar;