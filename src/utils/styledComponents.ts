import { Box, Card } from "@mui/material";
import { styled } from "@mui/material/styles";

export const FromListContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    margin: "0.95rem 0rem"
}))

export const PageContainer = styled(Box)(() => ({
    height: "100%", 
    boxSizing: "border-box"
}))

export const PageCardContainer = styled(Card)(() => ({
    height: "100%", 
    display: "flex", 
    flexWrap: "wrap"
}))