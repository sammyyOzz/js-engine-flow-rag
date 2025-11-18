// import { useJsEngineContext } from "@/context/js-engine-context";
import { Button } from "./ui/button";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";

function Navbar() {
  // const {
  //   // tree,
  //   parseSource,
  //   executionState,
  //   stepForward,
  //   stepBackward,
  //   playAll,
  //   pause,
  //   reset,
  // } = useJsEngineContext();

  // console.log("ast");
  // console.log(tree);
  // console.log("steps", executionState.steps);

  const handleParseClick = () => {
    // try {
    //   parseSource();
    // } catch (error) {
    //   alert(error);
    // }
  };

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

      </div>
    </div>
  );
}

export default Navbar;
