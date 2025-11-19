import { Editor } from "@monaco-editor/react";
import { MonacoSkeleton } from "./skeletons/monaco-skeleton";
import { useEffect, useRef, useState } from "react";
import { IHighlightRange } from "@/types/code-editor";
import { useDispatch, useSelector } from "react-redux";
import { selectHighlightLocation, selectSourceCode } from "@/store/js-engine-selectors";
import { setSourceCode } from "@/store/js-engine.slice";

interface CodeEditorProps {
  [anyProp: string]: any;
}

function CodeEditor({ ...props }: CodeEditorProps) {
  const [editorIsReady, setEditorIsReady] = useState(false);

  const editorRef = useRef<any>(null);

  const highlightLocation = useSelector(selectHighlightLocation);
  const sourceCode = useSelector(selectSourceCode);

  const dispatch = useDispatch();

  const handleChange = (value: string) => {
    dispatch(setSourceCode(value));
  }

  const handleMount = (editor: any) => {
    editorRef.current = editor;
    setEditorIsReady(true);
  };

  const highlightRange = ({
    startLine,
    startCol,
    endLine,
    endCol,
  }: IHighlightRange) => {
    if (editorRef.current) {
      editorRef.current.setSelection({
        startLineNumber: startLine,
        startColumn: startCol,
        endLineNumber: endLine,
        endColumn: endCol,
      });
    }
  };

  useEffect(() => {
    if (!editorIsReady) return;

    if (highlightLocation) {
      highlightRange({
        startLine: highlightLocation.start.line,
        startCol: highlightLocation.start.column,
        endLine: highlightLocation.end.line,
        endCol: highlightLocation.end.column,
      });
    } else {
      highlightRange({ startLine: 0, startCol: 0, endLine: 0, endCol: 0 });
    }
  }, [editorIsReady, highlightLocation]);

  return (
    <>
      <Editor
        width="100%"
        height="100%"
        theme="hc-black"
        defaultLanguage="javascript"
        loading={<MonacoSkeleton />}
        value={sourceCode}
        onChange={(value) => handleChange(value || "")}
        onMount={handleMount}
        {...props}
      />
    </>
  );
}

export default CodeEditor;
