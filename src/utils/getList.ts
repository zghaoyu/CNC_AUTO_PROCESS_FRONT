export function getList(total: number) {
    const list = []
    for (let index = 1; index <= total; index++) {
        list.push(index.toString())
    }
    return list
}