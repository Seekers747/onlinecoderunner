import { useState } from "react";
import { executeCode } from "./../../api";
import { Box, Button, Text } from "@chakra-ui/react";

type OutputProps = {
    editorRef: { current: { getValue: () => string } | null };
    language: string;
};

const Output = ({ editorRef, language }: OutputProps) => {
    const [output, setOutput] = useState("")
    
    const RunCode = async () => {
        if (!editorRef.current) return;
        const sourceCode = editorRef.current.getValue();
        if (!sourceCode) return;
    
        setOutput("Running...")
        try {
            const response = await executeCode(sourceCode, language)
            
            const stdout = response.run?.stdout || ""
            const stderr = response.run?.stderr || ""
    
            setOutput(stdout + (stderr ? "\n" + stderr : ""))
        } catch (error: any) {
            console.error(error)
            setOutput("Error: " + error.message)
        }
    }

    return (
        <Box w="50%">
            <Text mb={2} fontSize="lg">Output</Text>
            <Button colorPalette="green" variant="outline" mb={4} onClick={RunCode}>
                Run code
            </Button>
            <Box height="75vh" p={2} border="1px solid" borderRadius={4} borderColor="#333" style={{ whiteSpace: "pre" }}>
                {output}
            </Box>
        </Box>
    );
};

export default Output;
