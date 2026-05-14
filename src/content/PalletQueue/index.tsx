import { Box, Card, Grid, TextField } from "@mui/material";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ArrowLeftIcon from '@mui/icons-material/ArrowLeft';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { AssemblyData, changeFixtureInfo, setFixtureInfo } from "../../features/palletQueue";
import { MaterialInfo } from "./assembly";
import { AssemblyInfo } from "../../api/api";

interface Queue extends MaterialInfo {
    state: string;
    order_id: string;
}

interface PageQueue {
    order_id: string;
    list: Queue[]
}

interface PalletQueueProps {
    sx?: {},
    image_container_height?: number;
}

function PalletQueue(props: PalletQueueProps) {
    const dispatch = useAppDispatch()

    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const urlRef = useRef<string | null>(null);

    const assemblyList = useAppSelector(state => state.palletQueueSlice.assemblyList)
    const pageInfo = useAppSelector(state => state.palletQueueSlice.pageInfo)
    const fakeData: AssemblyData = assemblyList[0]
    const materialFixtureList = useAppSelector(state => state.palletQueueSlice.materialFixtureList)

    const fixtureInfo = useAppSelector(state => state.palletQueueSlice.fixtureInfo)

    const handleFetchBind = useCallback((event: KeyboardEvent) => {
        if (event.key === "Enter" || event.key === "ArrowRight") {

            const existed = materialFixtureList.find(m => m.material_id === fixtureInfo.material_id)

            if (existed) {
                const data: any = {
                    id: existed.id,
                    fixture: fixtureInfo.fixture_id,
                    assembly_queue: fakeData.id,
                    slot_index: fixtureInfo.slot_index
                }

                dispatch({ type: "update_material_fixture", payload: data })
            } else {
                const data: AssemblyInfo = {
                    material: fixtureInfo.material_id,
                    fixture: fixtureInfo.fixture_id,
                    slot_index: materialFixtureList[materialFixtureList.length - 1].slot_index + 1,
                    assembly_queue: fakeData.id
                }

                dispatch({ type: "assembly_material_fixture", payload: data })
            }

            dispatch(setFixtureInfo({ slot_index: fixtureInfo.slot_index + 1 }))

            // let ele = document.querySelector(`#fixture_input`) as HTMLInputElement
            // if (!ele) return
            // ele.focus()
        }

        if (event.key === "Delete") {
            const target = materialFixtureList.find(f => f.slot_index === fixtureInfo.slot_index)
            dispatch({ type: "cancel_assembly_info", payload: { delete_id: target.id, query_id: fakeData.id } })
        }
    }, [materialFixtureList, fakeData, fixtureInfo])

    const handleSelectSubId = (e: any) => {
        dispatch(changeFixtureInfo({ sub_id: Number(e.target.value) }))

        let ele = document.querySelector(`#fixture_input`) as HTMLInputElement
        if (!ele) return
        ele.focus()
    }

    const handleInputFixtureId = (e: any) => {
        dispatch(setFixtureInfo({ fixture_id: e.target.value }))
    }

    useEffect(() => {
        dispatch({ type: "get_pallet_queue", payload: { limit: pageInfo.pageLimited, page: pageInfo.page } })

        let ele = document.querySelector(`#fixture_input`) as HTMLInputElement
        if (!ele) return
        ele.focus()
    }, [])

    useEffect(() => {
        if (!fakeData) return
        dispatch({ type: "get_assembly_info", payload: fakeData.id })
    }, [fakeData])

    useEffect(() => {
        document.addEventListener('keydown', handleFetchBind);

        return () => {
            document.removeEventListener('keydown', handleFetchBind);
        }
    }, [handleFetchBind])

    useEffect(() => {
        if (fixtureInfo.files.length === 0) return;

        try {
            // 🔑 Base64 → Blob → URL
            const fileData = fixtureInfo.files[fixtureInfo.sub_id - 1] as any
            const base64Data = fileData.file_content;
            const byteCharacters = atob(base64Data);
            const byteNumbers = new Array(byteCharacters.length)
                .fill(0)
                .map((_, i) => byteCharacters.charCodeAt(i));
            const byteArray = new Uint8Array(byteNumbers);

            const blob = new Blob([byteArray], { type: fileData.mime_type });
            const url = URL.createObjectURL(blob);

            // 清理旧 URL
            if (urlRef.current) {
                URL.revokeObjectURL(urlRef.current);
            }

            urlRef.current = url;
            setPdfUrl(url);
        } catch (err) {
            dispatch({ type: "main/setOpenSnackbar", payload: { open: true, message: `Failed to parse Base64 PDF: ${err}`, type: "error" } })
        }


        // 组件卸载时清理
        return () => {
            if (urlRef.current) {
                URL.revokeObjectURL(urlRef.current);
                urlRef.current = null;
            }
        };
    }, [fixtureInfo.files, fixtureInfo.sub_id]);

    return (
        <Card sx={{ fontSize: "1.3rem", padding: "1rem", boxSizing: "border-box", ...props.sx }}>
            <Box sx={{ width: "100%", backgroundColor: "white", mt: "1rem", borderRight: "1px solid #efefef", boxSizing: "border-box" }}>
                <Box sx={{
                    borderLeft: "1px solid #efefef",
                    borderTop: "1px solid #efefef",
                    borderBottom: "1px solid #efefef",
                    display: "flex",
                    boxSizing: "border-box"
                }}>
                    {/* <Box sx={{ height: "3rem", lineHeight: '3rem', p: "0rem 0.5rem", width: "20%", boxSizing: "border-box" }}>槽号</Box> */}
                    <Box sx={{ height: "3rem", lineHeight: '3rem', p: "0rem 0.5rem", borderLeft: "1px solid #efefef", width: "35%", boxSizing: "border-box" }}>材料ID</Box>
                    <Box sx={{ height: "3rem", lineHeight: '3rem', p: "0rem 0.5rem", borderLeft: "1px solid #efefef", width: "30%", boxSizing: "border-box" }}>子程序PDF</Box>
                    <Box sx={{ height: "3rem", lineHeight: '3rem', p: "0rem 0.5rem", borderLeft: "1px solid #efefef", width: "35%", boxSizing: "border-box" }}>夹具ID</Box>
                </Box>
                <Box sx={{ maxHeight: "50rem", overflow: "auto", scrollbarWidth: "none", boxSizing: "border-box" }}>
                    <Box sx={{ display: "flex", borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef", flexWrap: "wrap", boxSizing: "border-box" }}>
                        <Box sx={{
                            height: "3rem",
                            width: "100%",
                            display: "flex",
                            boxSizing: "border-box"
                        }}>
                            {/* <Box sx={{
                                width: "20%",
                                height: "3rem",
                                lineHeight: "3rem",
                                p: "0rem 0.5rem",
                                color: "white",
                                background: 'green',
                                boxSizing: "border-box",
                                borderBottom: "1px solid #efefef",
                            }} >
                                {fixtureInfo.slot_index}
                            </Box> */}
                            <Box sx={{
                                width: "35%",
                                height: "3rem",
                                lineHeight: "3rem",
                                p: "0rem 0.5rem",
                                color: "white",
                                borderLeft: "1px solid #efefef",
                                background: 'green',
                                boxSizing: "border-box",
                                borderBottom: "1px solid #efefef"
                            }} >
                                {fixtureInfo.material_id}
                            </Box>
                            <Box sx={{
                                width: "30%",
                                height: "3rem",
                                p: "0rem 0.5rem",
                                borderLeft: "1px solid #efefef",
                                boxSizing: "border-box",
                                borderBottom: "1px solid #efefef",
                                display: "flex",
                                alignItems: "center"
                            }} >
                                <select
                                    value={fixtureInfo.sub_id}
                                    onChange={handleSelectSubId}
                                    style={{
                                        background: "white",
                                        width: "100%",
                                        height: "2.5rem",
                                        lineHeight: "2.5rem",
                                        border: "none",
                                        padding: "0rem 0.5rem",
                                        boxSizing: "border-box"
                                    }}>
                                    {
                                        fixtureInfo.files.map((f: any, i) => {
                                            return <option key={i}>{f.sub_id}</option>
                                        })
                                    }
                                </select>
                            </Box>
                            <Box sx={{
                                width: "35%",
                                height: "3rem",
                                lineHeight: "3rem",
                                p: "0rem 0.5rem",
                                borderLeft: "1px solid #efefef",
                                borderBottom: "1px solid #efefef",
                                display: "flex",
                                boxSizing: "border-box"
                            }} >
                                <Box sx={{}}>
                                    <ArrowRightIcon sx={{ fontSize: "1.8rem", height: "2.5rem", lineHeight: "2.5rem", color: "black" }} />
                                </Box>
                                <Box sx={{ height: "2.5rem", lineHeight: "2.5rem", p: "0rem 0.8rem", width: "100%" }} >
                                    <input
                                        value={fixtureInfo.fixture_id}
                                        id={`fixture_input`}
                                        style={{
                                            width: "100%",
                                            height: "2.5rem",
                                            lineHeight: "2.5rem",
                                            border: "none",
                                            padding: "0rem 0.5rem",
                                            boxSizing: "border-box"
                                        }}
                                        onChange={handleInputFixtureId} />
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                    <div id='pdf_container' style={{
                        width: "100%",
                        height: `${props.image_container_height || 43}rem`,
                        overflow: "auto",
                        scrollbarWidth: "none",
                        boxSizing: "border-box",
                        display: "flex",
                        justifyContent: 'center',
                        alignItems: "center"
                    }}>
                        {
                            pdfUrl ? <iframe
                                src={pdfUrl || ''}
                                title={'装夹文件'}
                                width="100%"
                                height="650px"
                                style={{ border: '1px solid #ccc', marginTop: '1rem' }}
                            /> : null
                        }
                    </div>
                </Box>
            </Box>
        </Card>
    )
}

export default PalletQueue