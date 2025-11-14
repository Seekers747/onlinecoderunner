import { Button, Text, Box } from "@chakra-ui/react";

type ExportProps = {
  editorRef: { current: { getValue: () => string } | null };
  language: string;
};

const ExportCodeButton = ({ editorRef, language }: ExportProps) => {
  const handleExport = () => {
    if (!editorRef.current) return;
    const code = editorRef.current.getValue();
    const extension = language === "javascript" ? "js"
                    : language === "typescript" ? "ts"
                    : language === "python" ? "py"
                    : language === "java" ? "java"
                    : language === "csharp" ? "cs"
                    : language === "php" ? "php"
                    : "txt";

    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `snippet.${extension}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Box ml={2} mb={4}>
        <Text mb={2} fontSize="lg">
            Download file
        </Text>
        <Button variant="outline" color="blue.500" colorScheme="blue" onClick={handleExport}>
            Export {language}
        </Button>
    </Box>
  );
};

export default ExportCodeButton;
