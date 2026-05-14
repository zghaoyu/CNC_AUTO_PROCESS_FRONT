import * as echarts from "echarts/core"

export const generateChart = (id: string, useList: any[], options = {}) => {
    echarts.use(useList)
    const e = document.getElementById(id)
    if (e) {
        let ele = echarts.init(e)
        ele.setOption(options)
    }
}

export const getCurrentTaskProcessUseOptions = (title: string, taskName: string, process: number) => {
        return {
            title: {
                text: title,
                textStyle: {
                    fontSize: 14  // 设置标题字号为18px
                },
                subtext: taskName,
                left: "center"
            },
            series: [{
                type: 'pie',
                radius: ['33%', '53%'], // 内外半径，形成环形
                avoidLabelOverlap: false,
                silent: true, // 禁用交互
                label: {
                    show: true,
                    position: 'center',
                    formatter: `${process}%`, // 中心显示百分比
                    fontSize: 20,
                    fontWeight: 'bold'
                },
                data: [
                    {
                        value: process,
                        name: '进度',
                        itemStyle: { color: '#4A72C1' } // 进度颜色
                    },
                    {
                        value: 100 - process,
                        name: '剩余',
                        itemStyle: { color: '#e0e0e0' } // 背景色
                    }
                ]
            }]
        }
    }