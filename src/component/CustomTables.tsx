import * as React from 'react';
import { ColorObject, styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { Box, Checkbox, Tooltip } from '@mui/material';
import theme from '../theme';
import { ProductionInterface } from '../features/production';
import CustomDialog, { CustomDialogBtnInfo } from './CustomDialog';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import CustomState, { CustomStateEnum } from './CustomState';
import { isNull } from 'util';
import { useAppDispatch, useAppSelector } from '../utils/hooks';
import { resetInputError, setCloseTableDialog, setDeleteDialogInfo, setErrorMsg, setTableDialog, setTableOperatrRow } from '../features';
import CustomKeyValue from './CustomKeyValue';

export interface CustomCellProps {
  text: any;
  index: number;
  operateRow: number;
  fn: (data?: any) => void;
  dispatch: any;
  row?: any;
  cellText?: any
}

export interface CustomHeadElementProps {
  fn: (d: any) => void
}

export interface OperateFnInfo {
  tooltip: string;
  fn: (index: number) => void;
  element: React.ReactNode;
  dialogTitleText?: string;
}

export enum CustomTableCheckType {
  radio = "radio",
  group = "group"
}

export interface TableHeadItem {
  text: string;
  hidden?: boolean;
  showSort?: boolean;
  state?: boolean;
  editable?: boolean;
  editType?: string;
  editSelectOptions?: any;
  customHeadElement?: any;
  customElement?: any;
  fn?: (index: any) => void;
  deleteConfirm?: boolean;
  showOnEditTitle?: boolean;
}

export interface TableHeadSort {
  element: React.ReactNode,
  fn: () => void
}

export interface TableAddInfoProps {
  addMode: boolean,
  info: any
}

interface SortInterface {
  index: number;
  sort: number
  selected?: boolean
}

interface EditInfo {
  editMode: boolean;
  info: {
    row?: number | null;
  }
}

interface TablesProps {
  tableHeadInfo: TableHeadItem[]
  tableData: any[],
  editable?: boolean,
  ceilWidth?: number[]
  addInfo?: TableAddInfoProps,
  onEnter?: (data: any) => void,
  component?: any
  sx?: {}
  size?: any,
  operateInfo?: {
    pointer: string,
    fn_list: OperateFnInfo[]
  },
  checkInfo?: {
    type: CustomTableCheckType,
    text: string,
    width: string,
    selectKey: string,
    ifDisabled: (row: any) => boolean,
    fn?: (k: any) => void,
    checkBoxSize?: any
  }
  filterData?: string[]
}

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

function CustomTables(props: TablesProps) {
  const dispatch = useAppDispatch()
  const [checkedList, setCheckedList] = React.useState<any[]>([])
  const [addInfo, setAddInfo] = React.useState<any>(props.addInfo?.info)
  const [inputsList, setInputList] = React.useState<NodeListOf<HTMLInputElement>>()
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState<boolean>(false)
  const [editDialogOpen, setEditDialogOpen] = React.useState<boolean>(false)
  const [editDialogTitle, setEditDialogTitle] = React.useState<string>('修改数据')
  const [deleteDialogTitle, setDeleteDialogTitle] = React.useState<string>('删除数据')
  const [fnIndex, setFnIndex] = React.useState<number | null>(null)
  const [operationIndex, setOperationIndex] = React.useState<number | null>(null)
  const [sortsInfo, setSortsInfo] = React.useState<(SortInterface | undefined)[]>(props.tableHeadInfo.map((item, index) => {
    if (item.showSort) return { index: index, sort: 1 }
  }))

  const tableDialog = useAppSelector(state => state.mainSlice.tableDialog)
  const deleteDialogInfo = useAppSelector(state => state.mainSlice.deleteDialogInfo)
  const errorMsg = useAppSelector(state => state.mainSlice.errorMsg)
  const TableDialogContent = useAppSelector(state => state.mainSlice.tableDialog.content)
  const tableOperateRow = useAppSelector(state => state.mainSlice.tableOperatrRow)

  const addMode = React.useMemo(() => {
    return props.addInfo?.addMode
  }, [props.addInfo?.addMode])

  const IfSelected = (row: any) => {
    const find_id = checkedList.find(item => item.order_id === row.order_id && item.process_info === row.process_info)
    return find_id ? true : false
  }

  const handleClickCheck = (index: any) => {
    const info = props.tableData[index]
    let checkList: any[] = []

    setCheckedList((prev) => {
      if (props.checkInfo?.type == "radio") {
        checkList = [info]
        return checkList
      } else if (props.checkInfo?.type == "group") {
        const id_exesit = prev.find(item => item.order_id === info.order_id && item.process_info === info.process_info)
        const prev_ = [...prev]
        if (id_exesit) {
          checkList = prev_.filter(item => item.order_id !== id_exesit.order_id || item.process_info !== id_exesit.process_info)
          return checkList
        } else {
          checkList = [...prev_, info]
          return checkList
        }

      } else {
        return prev
      }
    })

    if (props.checkInfo?.fn) props.checkInfo.fn(checkList)
  }

  const recoveryDataToInit = () => {
    props.onEnter && props.onEnter(addInfo)

    setAddInfo(props.addInfo?.info)

    inputsList && inputsList[0].focus()
  }

  const handleEnter = (key: string) => (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key == "Enter") {
      Object.keys(addInfo).forEach((k, i) => {
        if (k == key && inputsList) {
          inputsList.length > i && inputsList[i + 1]?.focus()
          inputsList.length == i + 1 && recoveryDataToInit()
        }
      })
    }
  }

  const handleAddInputChange = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddInfo((prev: any) => {
      const prev_ = { ...prev }
      prev_[key] = e.target.value
      return prev_
    })
  }

  const handleDeleteDialogClose = () => {
    setDeleteDialogOpen(false)
    dispatch(setErrorMsg(''))
    // setOperationIndex(null)
  }

  const handleEditDialogClose = () => {
    setEditDialogOpen(false)
    setOperationIndex(null)
  }

  const handleClickSort = (index: number) => () => {
    if (props.tableData.length === 0) return
    const currentInfo = sortsInfo?.find(s => s?.index === index)
    const key = Object.keys(props.tableData[0])[index]

    if (!currentInfo) {
      props.tableData.sort((a, b) => a[key].localeCompare(b[key]))
    } else if (currentInfo.sort) {
      props.tableData.sort((a, b) => a[key].localeCompare(b[key]))
    } else {
      props.tableData.sort((a, b) => b[key].localeCompare(a[key]))
    }

    setSortsInfo((prev: any) => {
      let prev_ = [...prev]
      prev_ = prev_.map((p, i) => {
        if (p?.index == index) {
          return { index: index, sort: p.sort ? 0 : 1, selected: true }
        } else {
          return { ...p, selected: false }
        }
      })

      return prev_
    })
  }

  const deleteDialogBtns = [
    {
      text: "确认", handle: () => {

        if (operationIndex !== null && operationIndex !== null && fnIndex !== null) {
          if (props.tableData[operationIndex].state === '已组合') {
            dispatch(setErrorMsg('当前订单已组合不可删除'))
            return
          }

          props.operateInfo?.fn_list[fnIndex].fn(operationIndex)
        }

        handleDeleteDialogClose()
      }
    },
    {
      text: "取消", handle: handleDeleteDialogClose
    }
  ]

  const editDialogBtns = [
    {
      text: "确认", handle: () => {
        if (operationIndex !== null && operationIndex !== null && fnIndex !== null) {
          props.operateInfo?.fn_list[fnIndex].fn(operationIndex)
        }

        handleEditDialogClose()
      }
    },
    {
      text: "取消", handle: handleEditDialogClose
    }
  ]

  React.useEffect(() => {
    if (!addMode) return
    const addInputs: NodeListOf<HTMLInputElement> = document.querySelectorAll(".addInput")
    addInputs[0]?.focus()
    setInputList(addInputs)
  }, [addMode])

  return (
    <TableContainer component={props.component}>
      <Table size={props.size || "medium"} sx={{ tableLayout: "fixed", minWidth: "71rem", ...props.sx }} >
        <TableHead sx={{ backgroundColor: theme.palette.primary.main }}>
          <TableRow>
            {
              props.checkInfo ?
                <StyledTableCell align={"left"} width={props.checkInfo.width}>
                  {
                    props.checkInfo.text
                  }
                </StyledTableCell>
                : null
            }
            {
              props.tableHeadInfo.map((info, index) => {
                const CustomHeadElement = info.customHeadElement
                if (info.hidden) return null
                return (
                  <StyledTableCell
                    key={index}
                    align={index == 0 ? "center" : props?.operateInfo?.pointer == info.text ? "center" : "center"}
                    width={props.ceilWidth ? `${props.ceilWidth[index] || 20}%` : "20%"}
                  >
                    <Box sx={info.showSort ?
                      { display: "flex", justifyContent: index == 0 ? "flex-start" : "center", alignItems: "center" }
                      :
                      { display: "inline", textAlign: index == 0 ? "left" : "center" }}>
                      <Box sx={{ display: "flex", justifyContent: index === 0 ? 'flex-start' : "center" }}>{
                        info.customHeadElement ? <CustomHeadElement fn={info.fn} /> : info.text
                      }</Box>
                      <Box onClick={handleClickSort(index)} sx={{ display: "flex", alignItems: "center", ml: "0.5rem" }} >
                        {
                          info.showSort ?
                            sortsInfo?.map(((s, i) => {
                              if (s === undefined) {
                                return null
                              } else if (s.sort && s.index == index) {
                                return <ArrowDropUpIcon key={i} sx={{ fontSize: "1.5rem", color: s.selected ? "red" : "" }} />
                              } else if (!s.sort && s.index == index) {
                                return <ArrowDropDownIcon key={i} sx={{ fontSize: "1.5rem", color: s.selected ? "red" : "" }} />
                              }
                            }))
                            :
                            null
                        }
                      </Box>
                    </Box>
                  </StyledTableCell>
                )
              })
            }
          </TableRow>
        </TableHead>
        <TableBody>
          {
            props.tableData.length === 0 ?
              <tr style={{ display: "block", width: '100%', marginTop: "1rem" }}>
                <td style={{ fontSize: "0.9rem", fontWeight: "bold" }}>
                  暂无数据
                </td>
              </tr>
              : props.tableData.map((row, index) => {
                return (
                  <StyledTableRow key={index}>
                    {
                      props.checkInfo ?
                        <StyledTableCell align={"left"}>
                          <Checkbox
                            size={props.checkInfo.checkBoxSize}
                            checked={IfSelected(row)}
                            sx={{ p: "0rem" }}
                            disabled={props.checkInfo.ifDisabled(row)}
                            onClick={() => { handleClickCheck(index) }} />
                        </StyledTableCell>
                        : null
                    }
                    {
                      Object.keys(row).map((r, i) => {
                        let CustomCell = null
                        if (props.tableHeadInfo[i]?.customElement !== undefined) CustomCell = props.tableHeadInfo[i].customElement
                        if (props.tableHeadInfo[i].hidden) return null
                        return <StyledTableCell
                          key={i}
                          align={i === 0 ? "left" : "center"}
                          sx={{
                            maxWidth: props.ceilWidth ? `${props.ceilWidth[i] || 20}%` : "20%",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            overflow: "hidden"
                          }}
                        >
                          {
                            props.tableHeadInfo[i].text == props?.operateInfo?.pointer ?
                              <Box
                                sx={{
                                  display: props?.operateInfo?.pointer == props.tableHeadInfo[i].text ? "flex" : "",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  height: "100%"
                                }}>
                                {
                                  props.operateInfo.fn_list.map((f, i_) => {
                                    if (f.element) {
                                      return (
                                        <Tooltip key={i_} title={f.tooltip} placement={"top-start"} >
                                          <Box>
                                            <Box
                                              sx={{ marginLeft: i_ == 0 ? "0rem" : "0.5rem" }}
                                              onClick={() => {
                                                if (f.tooltip.indexOf("删除") !== -1) {
                                                  setDeleteDialogTitle(f.dialogTitleText || '删除数据')
                                                  setDeleteDialogOpen(true)
                                                  setFnIndex(i_)
                                                } else if (f.tooltip.indexOf("编辑") !== -1) {
                                                  let title = f.dialogTitleText || '修改数据'
                                                  props.tableHeadInfo.forEach((h, hi) => {
                                                    if (h.showOnEditTitle) {
                                                      title = title + "  " + row[Object.keys(row)[hi]]
                                                    }
                                                  })
                                                  setEditDialogTitle(title)
                                                  setEditDialogOpen(true)
                                                  setFnIndex(i_)
                                                } else {
                                                  f.fn(index)
                                                }


                                                dispatch(setTableOperatrRow(row))
                                                setOperationIndex(index)
                                              }}>
                                              {index == 0 && addMode ? null : f.element}
                                            </Box>
                                          </Box>
                                        </Tooltip>
                                      )
                                    } else {
                                      return (
                                        <Tooltip key={i} title={f.tooltip} placement={"top-start"} >
                                          <span key={i}>Error</span>
                                        </Tooltip>
                                      )
                                    }
                                  })
                                }
                              </Box>
                              :
                              addMode && index == 0 ?
                                addInfo && Object.keys(addInfo).find((k) => k == r)
                                  ?
                                  <input
                                    className={`addInput`}
                                    key={i}
                                    value={addInfo[r] || 0}
                                    style={{
                                      border: "none",
                                      width: "100%",
                                      textAlign: "center"
                                    }}
                                    onKeyDown={handleEnter(r)}
                                    onChange={handleAddInputChange(r)} />
                                  :
                                  <Tooltip placement='top-start' title={`${row[r]}`}>{
                                    props.tableHeadInfo[i].state ? <CustomState text={row[r]} state={CustomStateEnum.error} /> : row[r]
                                  }</Tooltip>
                                :
                                CustomCell ?
                                  <CustomCell
                                    text={row[r]}
                                    index={index}
                                    fn={props.tableHeadInfo[i].fn}
                                    operateRow={tableOperateRow}
                                    dispatch={dispatch}
                                    row={row}
                                    cellText={props.tableHeadInfo[i].text} />
                                  :
                                  <Tooltip placement='top-start' title={`${row[r]}`}>{row[r]}</Tooltip>
                          }
                        </StyledTableCell>
                      })
                    }
                  </StyledTableRow>
                )
              })
          }
        </TableBody>

        <CustomDialog
          dialogTitle={tableDialog.title}
          open={tableDialog.open}
          handleClose={() => {
            dispatch(setCloseTableDialog())
          }}
          btnInfos={tableDialog.btns}
          maxWidth={tableDialog.size || 'md'}>
          <Box sx={{ display: "flex", justifyContent: "center", width: tableDialog.conntentWidth || "35rem" }}>
            <TableDialogContent
              list={tableDialog.data}
            />
          </Box>
        </CustomDialog>

        <CustomDialog
          dialogTitle={deleteDialogTitle}
          open={deleteDialogOpen}
          handleClose={handleDeleteDialogClose}
          btnInfos={deleteDialogBtns}>
          {
            operationIndex === null ?
              null
              :
              <Box sx={{ width: "35rem", fontSize: "0.9rem" }}>
                <Box sx={{ mb: "1rem", color: errorMsg === '' ? '' : 'red' }}>{errorMsg === "" ? "下面信息的数据即将被删除：" : errorMsg}</Box>
                {
                  props.tableData[operationIndex] ? Object.keys(props.tableData[operationIndex]).map((k, i) => {
                    const data = props.tableData[operationIndex][k]
                    if (props.tableHeadInfo[i].deleteConfirm) return (
                      <Box sx={{ mb: "0.5rem" }} key={k}>
                        <span>{props.tableHeadInfo[i].text}</span>
                        <span style={{ marginLeft: "0.3rem", marginRight: "0.8rem" }}>:</span>
                        <span>{typeof data === 'string' ? data : JSON.stringify(data)}</span>
                      </Box>
                    )
                  }) : null
                }
              </Box>
          }
        </CustomDialog>

        <CustomDialog
          dialogTitle={editDialogTitle}
          open={editDialogOpen}
          handleClose={() => {
            setEditDialogOpen(false)
          }}
          btnInfos={editDialogBtns}>
          <Box sx={{ width: "35rem", display: "flex", flexWrap: "wrap" }}>
            {
              props.tableHeadInfo.map((head, index) => {
                if (head.text === '操作') return null
                if (!head.editable) return null
                return (
                  <CustomKeyValue
                    key={index}
                    keyText={head.text}
                    value={tableOperateRow ? tableOperateRow[Object.keys(tableOperateRow)[index]] : null}
                    type={head.editType}
                    selectOptions={head.editSelectOptions}
                    width='45%'
                    keyWidth={40}
                    sx={{ m: "0.5rem" }}
                    handleOnchange={(e) => {
                      const updateInfo = {
                        key: head,
                        value: e.target.value
                      }
                      const fn = props.tableHeadInfo[index].fn

                      if (fn === undefined || tableOperateRow === null) return
                      fn(updateInfo)

                      const data = { ...tableOperateRow as any, }
                      data[Object.keys(tableOperateRow)[index]] = updateInfo.value
                      dispatch(setTableOperatrRow(data))
                    }} />
                )
              })
            }
          </Box>
        </CustomDialog>
      </Table>
    </TableContainer>
  );
}

export default CustomTables