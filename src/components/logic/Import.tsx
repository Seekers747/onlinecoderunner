import { Button, Text, Box } from "@chakra-ui/react"

type ImportProps = {
  editorRef: { current: { setValue: (val: string) => void } | null }
  language: string
  onFileLoaded?: (content: string) => void
}

const ImportCodeButton = ({ editorRef, language, onFileLoaded }: ImportProps) => {
  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || !editorRef.current) return
    const file = event.target.files[0]
    const reader = new FileReader()
    
    reader.onload = (e) => {
      const content = e.target?.result as string
      editorRef.current?.setValue(content)
      if (onFileLoaded) onFileLoaded(content)
    }

    reader.readAsText(file)
    event.target.value = ""
  }

  return (
    <Box ml={2} mb={4}>
      <Text mb={2} fontSize="lg">
        Import file
      </Text>
      <Button colorPalette="blue" variant="outline" as="label">
        Import {language}
        <input
          type="file"
          accept={
            language === "javascript" ? ".js" :
            language === "typescript" ? ".ts" :
            language === "python" ? ".py" :
            language === "java" ? ".java" :
            language === "csharp" ? ".cs" :
            language === "php" ? ".php" :
            ".txt"
          }
          onChange={handleImport}
          hidden
        />
      </Button>
    </Box>
  )
}

export default ImportCodeButton
