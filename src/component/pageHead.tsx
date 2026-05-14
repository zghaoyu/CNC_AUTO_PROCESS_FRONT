import { Box, Button, Divider } from "@mui/material";
import { styled } from "@mui/material/styles";
import CustomButton from "./CustomButton"

export interface PageHeadBtnDesc {
    tooltip: string,
    text: string,
    fn: () => void,
    variant?: any,
    color?: any
}

interface PageHeadProps {
    pageHeadText: string,
    pageHeadDesc: string,
    pageButtonList: PageHeadBtnDesc[]
}

const PageHeadConatiner = styled(Box)(() => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
}))

function PageHead(props: PageHeadProps) {
    return (
        <PageHeadConatiner>
            <Box>
                <Box sx={{ fontSize: "2rem", fontWeight: "bold" }}>{props.pageHeadText}</Box>
                <Divider sx={{ margin: "0.5rem 0rem" }} />
                <Box sx={{ fontSize: "0.8rem", color: "gray" }}>{props.pageHeadDesc}</Box>
            </Box>
            <Box>
                {
                    props.pageButtonList.map((btn, i) => {
                        return (
                            <CustomButton
                                key={i}
                                tooltipText={btn.tooltip}
                                buttonText={btn.text}
                                handle={btn.fn}
                                variant={btn.variant}
                                color={btn.color}
                                sx={{ textTransform: "none" }} />
                        )
                    })
                }
            </Box>
        </PageHeadConatiner>
    )
}

export default PageHead