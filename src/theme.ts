import { createTheme, Theme } from "@mui/material/styles"
import { dark, light } from "@mui/material/styles/createPalette"

export interface StateTheme {
    state: {
        success: {
            bg: string,
            text: string
        },
        error: {
            bg: string,
            text: string
        },
        idle: {
            bg: string,
            text: string
        },
        abort: {
            bg: string,
            text: string
        }
    }
}

const theme: Theme = createTheme({
    palette: {
        primary: {
            // main: "#4A72C1",
            main: "#04346C",
            light: "#6899D3",
            dark: "#0E53A7"
        },
        secondary: {
            main: "#757575",
            light: "rgba(255, 255, 255, 0.06)",
            dark: "#212121",
        }
    }
})

export const stateTheme: StateTheme = {
    state:{
        success: {
            bg: "#edffee",
            text: "#37b03e"
        },
        error: {
            bg: "#fee1dc",
            text: "#e25f47"
        },
        idle:{
            bg: "#fef0dc",
            text: "#e2a047"
        },
        abort: {
            bg: "#dcdffe",
            text: "#4757e2"
        }
    }
}

export default theme