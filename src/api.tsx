// @ts-ignore
import axios from "axios";
// @ts-ignore
import { Languages } from "./constants";

const API = axios.create({
    baseURL: "http://localhost:3001"
});

export const executeCode = async (sourceCode: string, language: string) => {
    try {
        const response = await API.post("/execute", {
            language: language,
            version: Languages[language],
            files: [
                {
                    content: sourceCode
                }
            ]
        });

        return response.data
    } catch (error) {
        console.error("Execution error:", error)
        throw error
    }
};
