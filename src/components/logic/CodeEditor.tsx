import { Box, HStack } from "@chakra-ui/react";
import { Editor } from "@monaco-editor/react";
import { useRef, useState } from "react";
import LanguageSelector from "./LanguageSelector";
// @ts-ignore: No declaration file for '../../constants'
import { CodeSnippets } from "../../constants";
import Output from "./Output";
import * as monaco from "monaco-editor";
import Export from "./Export";
import Import from "./Import";

const CodeEditor = () => {
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const [value, setValue] = useState(CodeSnippets["javascript"]);
  const [language, setLanguage] = useState("javascript");

  const focusEditor = (editor: monaco.editor.IStandaloneCodeEditor) => {
    editorRef.current = editor;
    editor.focus();
  };

  const onSelectLanguage = (language: string) => {
    setLanguage(language);
    setValue(CodeSnippets[language]);
  };

    return (
        <Box>
        <HStack gap={4} align="start">
            <Box w="50%">
            <HStack gap={4} mb={4}>
                <LanguageSelector language={language} onSelectLanguage={onSelectLanguage} />
                <Import editorRef={editorRef} language={language} />
                <Export editorRef={editorRef} language={language} />
            </HStack>
            <Editor
                height="75vh"
                theme="vs-dark"
                language={language}
                value={value}
                onMount={focusEditor}
                onChange={(value) => setValue(value ?? "")}
            />
            </Box>
            <Output editorRef={editorRef} language={language} />
        </HStack>
        </Box>
    );
};

export default CodeEditor