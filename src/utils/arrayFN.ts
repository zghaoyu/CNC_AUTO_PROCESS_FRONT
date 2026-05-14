// 通用的 groupBy 函数
export function groupBy<T, K extends keyof T>(array: T[], key: K): Record<string, T[]> {
  return array.reduce((acc, item) => {
    const keyValue = String(item[key]);
    if (!acc[keyValue]) {
      acc[keyValue] = [];
    }
    acc[keyValue].push(item);
    return acc;
  }, {} as Record<string, T[]>);
}

export function groupByTwoKeys<
  T,
  K1 extends keyof T,
  K2 extends keyof T
>(
  items: T[],
  key1: K1,
  key2: K2
): Record<string, Record<string, T[]>> {
  return items.reduce((acc, item) => {
    const val1 = String(item[key1]); // 转为字符串以确保作为合法 key
    const val2 = String(item[key2]);

    if (!acc[val1]) acc[val1] = {};
    if (!acc[val1][val2]) acc[val1][val2] = [];

    acc[val1][val2].push(item);
    return acc;
  }, {} as Record<string, Record<string, T[]>>);
}

export function getSetArray(list: any[]) {
    const l: any = []
    list.forEach(item => {
        if (l.length === 0) {
            l.push(item)
        } else {
            const existed = l.find((l_: any) => item.order_id !== '' && l_.order_id === item.order_id && l_.process_id === item.process_id)
            if (!existed) {
                l.push(item)
            }
        }
    })

    return l
}