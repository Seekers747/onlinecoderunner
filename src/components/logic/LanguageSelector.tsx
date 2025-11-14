import { Box, Button, Menu, Portal, Text } from "@chakra-ui/react"
// @ts-ignore: No declaration file for '../../constants'
import { Languages } from "../../constants"

const LanguageSelector = ({language, onSelectLanguage } : {language: string; onSelectLanguage: (language: string) => void; }) => {
    return (
        <Box ml={2} mb={4}>
        <Text mb={2} fontSize="lg">
            Language:
        </Text>
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button colorPalette="orange" variant="outline" size="sm">
                    {language}
                </Button>
            </Menu.Trigger>
            <Portal>
            <Menu.Positioner>
                <Menu.Content>
                    {Object.keys(Languages).map((lang) => (
                        <Menu.Item key={lang} value={lang} onClick={() => onSelectLanguage(lang)}>
                            {lang}
                        </Menu.Item>
                    ))}
                </Menu.Content>
            </Menu.Positioner>
            </Portal>
        </Menu.Root>
        </Box>
    )
}

export default LanguageSelector;
