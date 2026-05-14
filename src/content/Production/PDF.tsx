import React from 'react';
import { Document, Page, Text, View, StyleSheet, pdf, Font } from '@react-pdf/renderer';
import GradeIcon from '@mui/icons-material/Grade';
import { downLoadFilesByIpc, downloadWithStandardMethod } from '../../utils/file_download';
import { BorderBottom } from '@mui/icons-material';

export const registerLocalFonts = () => {
  const localFonts = [
    {
      family: 'LocalSimHei',
      src: '/fonts/SourceHanSansSC-VF.ttf', // 从网上下载后放在public/fonts/
    }
  ];

  for (const font of localFonts) {
    try {
      Font.register(font);
      return font.family;
    } catch (error) {

    }
  }

  return null;
};

registerLocalFonts()

// 创建样式
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: 'white',
    padding: 30,
  },
  title: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'LocalSimHei', // 使用黑体
  },
  info: {
    fontSize: 12,
    textAlign: 'left',
    fontFamily: 'LocalSimHei', // 使用黑体
  },
  order_info: {
    fontSize: 10,
    textAlign: 'left',
    fontFamily: 'LocalSimHei', // 使用黑体
  },
  table: {
    width: 'auto',
    fontFamily: 'LocalSimHei', // 使用黑体
    marginTop: 10
  },
  tableRow: {
    margin: 'auto',
    flexDirection: 'row',
    borderStyle: 'solid',
    borderRightWidth: 1,
    borderBottomWidth: 0
  },
  tableHeadRow: {
    margin: 'auto',
    flexDirection: 'row',
    borderStyle: 'solid',
    borderTopWidth: 0,
    borderBottomWidth: 0,
    borderRightWidth: 1,
  },
  tableColNumber: {
    width: 50,
    borderStyle: 'solid',
    borderWidth: 1,
    borderRightWidth: 0,
    borderTopWidth: 0
  },
  tableColText: {
    width: 70,
    borderStyle: 'solid',
    borderWidth: 1,
    borderRightWidth: 0,
    borderTopWidth: 0
  },
  tableCell: {
    margin: 'auto',
    fontSize: 8,
    padding: 5,
  },
});

interface DataItem {
  avoid_length: string;
  name: string;
  type: number;
  diameter: string;
  length: string;
  location: string;
  is_non_std: string;
  max_z: number
}

interface MyDocumentProps {
  data: DataItem[];
  info: any;
  orderToolInfoList: any;
}

export const MyDocument: React.FC<MyDocumentProps> = ({ data, info, orderToolInfoList }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>刀具清单</Text>
      <Text style={styles.info}>{`序号： ${info.id}`}</Text>
      <Text style={styles.info}>{`CNC 名称： ${info.cnc}`}</Text>
      <Text style={styles.info}>{`创建时间： ${info.create_time}`}</Text>
      <Text style={styles.info}>{`加工时长： ${info.total_cycle_time.toFixed(2)}`}</Text>
      <Text style={styles.info}>订单-工序列表： </Text>
      {
        info.orders.map((o: any, i:number) => {
          return <Text key={i} style={styles.order_info}>{`${o.order_id} - ${o.process_id} - ${o.drawing_id}`}</Text>
        })
      }

      <View break={false} style={styles.table}>
        {/* 表头 */}
        <View style={styles.tableHeadRow}>
          <View style={{ width: 30 }}>

          </View>
          <View style={{ ...styles.tableColNumber, borderTopWidth: 1 }}>
            <Text style={styles.tableCell}>序号</Text>
          </View>
          <View style={{ ...styles.tableColNumber, borderTopWidth: 1 }}>
            <Text style={styles.tableCell}>刀号</Text>
          </View>
          <View style={{ ...styles.tableColText, borderTopWidth: 1 }}>
            <Text style={styles.tableCell}>名称</Text>
          </View>
          <View style={{ ...styles.tableColText, borderTopWidth: 1 }}>
            <Text style={styles.tableCell}>类型</Text>
          </View>
          <View style={{ ...styles.tableColNumber, borderTopWidth: 1 }}>
            <Text style={styles.tableCell}>直径</Text>
          </View>
          <View style={{ ...styles.tableColNumber, borderTopWidth: 1 }}>
            <Text style={styles.tableCell}>安装长度</Text>
          </View>
          <View style={{ ...styles.tableColNumber, borderTopWidth: 1 }}>
            <Text style={styles.tableCell}>避位长度</Text>
          </View>
          <View style={{ ...styles.tableColNumber, borderTopWidth: 1 }}>
            <Text style={styles.tableCell}>最大深度</Text>
          </View>
          <View style={{ ...styles.tableColText, borderTopWidth: 1 }}>
            <Text style={styles.tableCell}>是否标准</Text>
          </View>
        </View>
        {/* 表格内容 */}
        {data.map((item, index) => (
          <View wrap={false} style={styles.tableRow} key={index}>
            <View style={{ width: 30, display: "flex", alignItems: "center", padding: 8 }}>
              {
                item.name.startsWith("*") ?
                  <Text style={{ width: "0.3rem", height: "0.3rem", borderRadius: "0.15rem", backgroundColor: "black" }}></Text>
                  // <Text style={{ ...styles.tableCell, fontSize: "1rem" }}>*</Text>
                  :
                  null
              }
            </View>
            <View style={styles.tableColNumber}>
              <Text style={styles.tableCell}>{index + 1}</Text>
            </View>
            <View style={styles.tableColNumber}>
              <Text style={styles.tableCell}>{item.location}</Text>
            </View>
            <View style={styles.tableColText}>
              <Text style={styles.tableCell}>{item.name.startsWith("*") ? item.name.split("*")[1] : item.name}</Text>
            </View>
            <View style={styles.tableColText}>
              <Text style={styles.tableCell}>{item.type}</Text>
            </View>
            <View style={styles.tableColNumber}>
              <Text style={styles.tableCell}>{item.diameter}</Text>
            </View>
            <View style={styles.tableColNumber}>
              <Text style={styles.tableCell}>{item.length || '暂无'}</Text>
            </View>
            <View style={styles.tableColNumber}>
              <Text style={styles.tableCell}>{item.avoid_length || '暂无'}</Text>
            </View>
            <View style={styles.tableColNumber}>
              <Text style={styles.tableCell}>{item.max_z || '暂无'}</Text>
            </View>
            <View style={styles.tableColText}>
              <Text style={styles.tableCell}>{item.is_non_std ? "非标准刀具" : "标准刀具"}</Text>
            </View>
          </View>
        ))}
      </View>

      <View break={false} style={styles.table}>
        {
          Object.keys(orderToolInfoList).map((o, i) => {
            const data = orderToolInfoList[o]
            return (
              <View key={i}>
                <Text style={{ ...styles.order_info, marginBottom: 5, marginLeft: 30 }}>{`${o}`}</Text>
                <View style={styles.tableHeadRow}>
                  <View style={{ width: 30 }}>

                  </View>
                  <View style={{ ...styles.tableColText, borderTop: 1, width: 170 }}>
                    <Text style={styles.tableCell}>刀名称</Text>
                  </View>
                  <View style={{ ...styles.tableColText, borderTop: 1, width: 170 }}>
                    <Text style={styles.tableCell}>旧刀号</Text>
                  </View>
                  <View style={{ ...styles.tableColText, borderTop: 1, width: 170 }}>
                    <Text style={styles.tableCell}>新刀号</Text>
                  </View>
                </View>
                {
                  data.map((d: any, i_: number) => {
                    return (
                      <View style={styles.tableRow} key={`${i} - ${i_}`}>
                        <View style={{ width: 30 }}>

                        </View>
                        <View style={{ ...styles.tableColText, width: 170 }}>
                          <Text style={styles.tableCell}>{d.name}</Text>
                        </View>
                        <View style={{ ...styles.tableColText, width: 170 }}>
                          <Text style={styles.tableCell}>{d.tool_number}</Text>
                        </View>
                        <View style={{ ...styles.tableColText, width: 170 }}>
                          <Text style={styles.tableCell}>{d.location}</Text>
                        </View>
                      </View>
                    )
                  })
                }
              </View>
            )
          })
        }
      </View>
    </Page>
  </Document>
);

export const exportToPDF = async (data: any, info: any, orderToolInfoList: any) => {
  const blob = await pdf(<MyDocument data={data} info={info} orderToolInfoList={orderToolInfoList} />).toBlob();
  downLoadFilesByIpc([blob, `tool_list_${info.cnc}_${info.id}.pdf`], true)
};