import { Box, Button, Card, Grid } from "@mui/material";
import React, { useState, useMemo, useEffect } from 'react';
import CustomKeyValue from "../../component/CustomKeyValue";
import CustomDialog, { CustomDialogBtnInfo } from "../../component/CustomDialog";
import AddIcon from "@mui/icons-material/Add"
import DeleteIcon from "@mui/icons-material/Delete"
import CheckIcon from '@mui/icons-material/Check';
import { useAppDispatch, useAppSelector } from "../../utils/hooks";
import { ToolParameterConfig } from "../../api/api";
import { setAddRuleList, setRules } from "../../features/rule";

// 操作符定义
type Operator = '>' | '<' | '=' | '>=' | '<=';

interface Condition {
    id?: number;
    operator: Operator;
    value: string | number;
}

interface AddCondition {
    mode: boolean | number;
    rule: Condition[];
}

interface ConditionSetup {
    toolTpye: string;
    rule: Condition[][]
}

interface ConditionInputProps {
    value?: Condition;
    onChange?: (cond: Condition) => void;
    // 可选：指定值类型，默认 'text'
    valueType?: 'text' | 'number' | 'date';
    label?: string;
    sx?: {}
}

const OPERATOR_OPTIONS: { label: string; value: Operator }[] = [
    { label: '=', value: '=' },
    { label: '>', value: '>' },
    { label: '<', value: '<' },
    { label: '≥', value: '>=' },
    { label: '≤', value: '<=' },
];

const ConditionInput: React.FC<ConditionInputProps> = ({
    value = { operator: '=', value: '' },
    onChange,
    valueType = 'text',
    label = '条件',
    sx = {}
}) => {
    const [operator, setOperator] = useState<Operator>(value.operator);
    const [inputValue, setInputValue] = useState<string>(String(value.value));

    // 根据 valueType 决定输入框类型
    const inputType = useMemo(() => {
        switch (valueType) {
            case 'number': return 'number';
            case 'date': return 'date';
            default: return 'text';
        }
    }, [valueType]);

    const handleChange = () => {
        let val: string | number = inputValue;
        if (valueType === 'number' && inputValue) {
            val = parseFloat(inputValue);
            if (isNaN(val)) return; // 无效数字不触发
        }
        onChange?.({ operator, value: val });
    };

    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', fontSize: "0.9rem", ...sx }}>
            {/* {label && <span>{label}：</span>} */}

            {/* 操作符下拉 */}
            <select
                value={operator}
                onChange={(e) => {
                    const op = e.target.value as Operator;
                    setOperator(op);
                    onChange?.({ operator: op, value: inputValue });
                }}
                style={{
                    padding: '6px 10px',
                    borderRadius: 4,
                    border: '1px solid #d9d9d9',
                    minWidth: 60,
                    textAlign: 'center',
                }}
            >
                {OPERATOR_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>

            {/* 值输入框 */}
            <input
                type={inputType}
                value={inputValue}
                onChange={(e) => {
                    setInputValue(e.target.value);
                }}
                onBlur={handleChange}
                onKeyDown={(e) => e.key === 'Enter' && handleChange()}
                placeholder="请输入值"
                style={{
                    padding: '6px 10px',
                    borderRadius: 4,
                    border: '1px solid #d9d9d9',
                    minWidth: 120,
                }}
            />
        </div>
    );
};

export default function ToolRule() {
    const dispatch = useAppDispatch()

    const [openAddToolTypeDialog, setOpenAddToolTypeDialog] = useState(false)
    const [addToolType, setAddToolType] = useState('')
    const [addRuleInfo, setAddRuleInfo] = useState<AddCondition>({
        mode: false,
        rule: [
            { operator: '=' as const, value: '' },
            { operator: '=' as const, value: '' },
            { operator: '=' as const, value: '' }
        ]
    })
    const [ruleSetup, setRuleSetup] = useState<ConditionSetup[]>([])

    const rules = useAppSelector(state => state.rulesSlice.rules)
    const pageInfo = useAppSelector(state => state.rulesSlice.pageInfo)
    const updateRuleList = useAppSelector(state => state.rulesSlice.updateRuleList)
    const addRuleList = useAppSelector(state => state.rulesSlice.addRuleList)

    const checkAddRule = (index: number) => () => {
        setRuleSetup((p) => {
            const p_ = [...p]
            let data = { ...p[index] }

            if (data.rule.length === 0) {
                data.rule = [addRuleInfo.rule]
            } else {
                data.rule = [...data.rule, addRuleInfo.rule]
            }

            p_.splice(index, 1, data)

            return p_
        })

        setAddRuleInfo((p) => {
            return { ...p, mode: false }
        })


        const data: ToolParameterConfig = {
            id: addRuleInfo.rule[0].id,
            tool_type: ruleSetup[index].toolTpye,
            diameter_range: `${addRuleInfo.rule[0].operator}${addRuleInfo.rule[0].value}`,
            length_range: `${addRuleInfo.rule[1].operator}${addRuleInfo.rule[1].value}`,
            avoid_length_range: `${addRuleInfo.rule[2].operator}${addRuleInfo.rule[2].value}`
        }

        dispatch({ type: "add_rule", payload: { data: data, query: { limit: pageInfo.pageLimited, page: pageInfo.page } } })
    }

    const handleChangeCondition = (toolIndex: number, index: number, conditionIndex: number) => (d: Condition) => {
        const data = [...ruleSetup]
        data[toolIndex].rule[index].splice(conditionIndex, 1, { ...data[toolIndex].rule[index][conditionIndex], ...d })
        setRuleSetup(data)
    }

    const handleChangeAddCondition = (conditionIndex: number) => (condition: any) => {
        setAddRuleInfo((p) => {
            const rule = [...p.rule]
            rule.splice(conditionIndex, 1, condition)
            return { ...p, rule: rule }
        })
    }

    const handleDeleteRule = (index: number, i: number) => () => {
        const id = ruleSetup[index].rule[i][0].id
        dispatch({ type: "delete_rule", payload: { id: id, query: { limit: pageInfo.pageLimited, page: pageInfo.page } } })
    }

    const handleSaveInfo = () => {
        ruleSetup.forEach(r => {
            r.rule.forEach(r_ => {
                const data: ToolParameterConfig = {
                    id: r_[0].id,
                    tool_type: r.toolTpye,
                    diameter_range: `${r_[0].operator}${r_[0].value}`,
                    length_range: `${r_[1].operator}${r_[1].value}`,
                    avoid_length_range: `${r_[2].operator}${r_[2].value}`
                }

                dispatch({ type: "update_rule", payload: { data, query: { ...data, limit: pageInfo.pageLimited, page: pageInfo.page } } })
            })
        })
    }

    const btnInfos: CustomDialogBtnInfo[] = [
        {
            text: '确认', handle: () => {
                setOpenAddToolTypeDialog(false)
                setRuleSetup((p) => {
                    return [...p, { toolTpye: addToolType, rule: [] }]
                })
                setAddToolType('')
            }
        },
        {
            text: '删除', handle: () => {
                setOpenAddToolTypeDialog(false)
                setAddToolType('')
            }
        },
    ]

    useEffect(() => {
        dispatch({ type: "get_rule", payload: { limit: pageInfo.pageLimited, page: pageInfo.page } })
    }, [])

    useEffect(() => {
        rules.forEach((r: ToolParameterConfig) => {
            setRuleSetup((p) => {
                if (!r.diameter_range || !r.length_range || !r.avoid_length_range) return []
                const diameter_range_data: Condition = {
                    id: r.id,
                    operator: r.diameter_range[1] === '=' ? (r.diameter_range[0] + r.diameter_range[1]) as Operator : r.diameter_range[0] as Operator,
                    value: r.diameter_range[1] === '=' ? r.diameter_range[2] : r.diameter_range[1]
                }
                const install_length_range_data: Condition = {
                    id: r.id,
                    operator: r.length_range[1] === '=' ? (r.length_range[0] + r.length_range[1]) as Operator : r.length_range[0] as Operator,
                    value: r.length_range[1] === '=' ? r.length_range[2] : r.length_range[1]
                }
                const avoid_length_range_data: Condition = {
                    id: r.id,
                    operator: r.avoid_length_range[1] === '=' ? (r.avoid_length_range[0] + r.avoid_length_range[1]) as Operator : r.avoid_length_range[0] as Operator,
                    value: r.avoid_length_range[1] === '=' ? r.avoid_length_range[2] : r.avoid_length_range[1]
                }

                if (p.length === 0) {
                    const list: ConditionSetup[] = [{ toolTpye: r.tool_type, rule: [[diameter_range_data, install_length_range_data, avoid_length_range_data]] }]
                    return list
                } else {
                    const targetIndex = p.findIndex(p_ => p_.toolTpye === r.tool_type)

                    if (targetIndex === -1) {
                        return [...p, { toolTpye: r.tool_type, rule: [[diameter_range_data, install_length_range_data, avoid_length_range_data]] }]
                    } else {
                        const p_ = [...p]
                        p_.splice(targetIndex, 1, { ...p[targetIndex], rule: [...p[targetIndex].rule, [diameter_range_data, install_length_range_data, avoid_length_range_data]] })
                        return p_
                    }
                }
            })
        })

        return () => {
            setRuleSetup([])
        }
    }, [rules])

    return (
        <Card sx={{ m: "1rem", p: "1rem", fontSize: "0.9rem" }}>
            <Button variant="contained" size="small" onClick={() => { setOpenAddToolTypeDialog(true) }}>添加刀具类型</Button>
            {/* <Button variant="contained" size="small" sx={{ ml: "1rem" }} onClick={handleAddInfo} >添加规则</Button> */}
            <Button variant="contained" size="small" sx={{ ml: "1rem" }} onClick={handleSaveInfo} >保存规则</Button>
            <Grid container sx={{ width: "100%", border: "1px solid #efefef", mt: "1rem", boxSizing: "border-box" }}>
                <Grid size={2.4} sx={{ height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem", boxSizing: "border-box" }}>刀具类型</Grid>
                <Grid size={2.4} sx={{ borderLeft: "1px solid #efefef", height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem", boxSizing: "border-box" }}>直径(mm)</Grid>
                <Grid size={2.4} sx={{ borderLeft: "1px solid #efefef", height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem", boxSizing: "border-box" }}>安装长度(mm)</Grid>
                <Grid size={2.4} sx={{ borderLeft: "1px solid #efefef", height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem", boxSizing: "border-box" }}>避位长度(mm)</Grid>
                <Grid size={2.4} sx={{ borderLeft: "1px solid #efefef", height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem", textAlign: "center", boxSizing: "border-box" }}>操作</Grid>
            </Grid>
            <Box sx={{ width: "100%", border: "1px solid #efefef", borderTop: 0, borderBottom: 0, boxSizing: "border-box" }}>
                {
                    ruleSetup.map((tc, ti) => {
                        return (
                            <Grid container key={ti}>
                                <Grid size={2.4} sx={{ borderBottom: "1px solid #efefef" }}>
                                    <Box sx={{ width: "100%", height: `${(tc.rule.length + 1 + (addRuleInfo.mode === ti ? 1 : 0)) * 2.2}rem`, lineHeight: `${(tc.rule.length + 1 + (addRuleInfo.mode === ti ? 1 : 0)) * 2.2}rem`, padding: "0rem 0.5rem" }}>
                                        {tc.toolTpye}
                                    </Box>
                                </Grid>
                                <Grid size={9.6} >
                                    {
                                        tc.rule.map((r, i) => {
                                            return (
                                                <Grid container key={ti + '-' + i}>
                                                    <Grid size={3} sx={{ borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef" }}>
                                                        <ConditionInput
                                                            valueType="number"
                                                            value={r[0]}
                                                            onChange={handleChangeCondition(ti, i, 0)}
                                                            sx={{ height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem" }}
                                                        />
                                                    </Grid>
                                                    <Grid size={3} sx={{ borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef" }}>
                                                        <ConditionInput
                                                            valueType="number"
                                                            value={r[1]}
                                                            onChange={handleChangeCondition(ti, i, 1)}
                                                            sx={{ height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem" }}
                                                        />
                                                    </Grid>
                                                    <Grid size={3} sx={{ borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef" }}>
                                                        <ConditionInput
                                                            valueType="number"
                                                            value={r[2]}
                                                            onChange={handleChangeCondition(ti, i, 2)}
                                                            sx={{ height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem" }}
                                                        />
                                                    </Grid>
                                                    <Grid size={3} sx={{ borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef" }}>
                                                        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "2.2rem" }}>
                                                            <DeleteIcon color="error" sx={{ fontSize: "1.2rem", textAlign: "center" }} onClick={handleDeleteRule(ti, i)} />
                                                        </Box>
                                                    </Grid>
                                                </Grid>
                                            )
                                        })
                                    }
                                    {
                                        addRuleInfo.mode === ti ?
                                            <Grid container>
                                                <Grid size={3} sx={{ borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef" }}>
                                                    <ConditionInput
                                                        valueType="number"
                                                        value={addRuleInfo.rule[0]}
                                                        onChange={handleChangeAddCondition(0)}
                                                        sx={{ height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem" }}
                                                    />
                                                </Grid>
                                                <Grid size={3} sx={{ borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef" }}>
                                                    <ConditionInput
                                                        valueType="number"
                                                        value={addRuleInfo.rule[1]}
                                                        onChange={handleChangeAddCondition(1)}
                                                        sx={{ height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem" }}
                                                    />
                                                </Grid>
                                                <Grid size={3} sx={{ borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef" }}>
                                                    <ConditionInput
                                                        valueType="number"
                                                        value={addRuleInfo.rule[2]}
                                                        onChange={handleChangeAddCondition(2)}
                                                        sx={{ height: "2.2rem", lineHeight: "2.2rem", padding: "0rem 0.5rem" }}
                                                    />
                                                </Grid>
                                                <Grid size={3} sx={{ borderLeft: "1px solid #efefef", borderBottom: "1px solid #efefef" }}>
                                                    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "2.2rem" }}>
                                                        <CheckIcon onClick={checkAddRule(ti)} sx={{ fontSize: "1.2rem", textAlign: "center", color: "green" }} />
                                                    </Box>
                                                </Grid>
                                            </Grid>
                                            :
                                            false
                                    }
                                    <Box sx={{
                                        height: "2.2rem",
                                        lineHeight: "2.2rem",
                                        borderLeft: "1px solid #efefef",
                                        borderBottom: "1px solid #efefef",
                                        textAlign: "center",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    }}>
                                        <AddIcon onClick={() => {
                                            setAddRuleInfo((p) => {
                                                if (p.mode) return p
                                                return { ...p, mode: ti }
                                            })
                                        }} />
                                    </Box>
                                </Grid>
                            </Grid>
                        )
                    })
                }
            </Box>

            <CustomDialog
                dialogTitle={"添加刀具类型"}
                open={openAddToolTypeDialog}
                handleClose={() => {
                    setOpenAddToolTypeDialog(false)
                }}
                btnInfos={btnInfos}>
                <Box sx={{ width: "35rem" }}>
                    <CustomKeyValue
                        keyWidth={30}
                        keyText={"刀具类型"}
                        value={addToolType}
                        sx={{ mt: "0.5rem" }}
                        handleOnchange={(e) => { setAddToolType(e.target.value) }} />
                </Box>
            </CustomDialog>
        </Card>
    )
}