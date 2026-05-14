export function dateToStringYMDHMS (date: Date) {
    let dateString = date.toISOString()
    let str = dateString.replace("T", " ")
    str = str.replace("Z", " ")
    str = str.split(".")[0]
    return str
}

export function dateToStringYMD (date: Date) {
    let dateString = date.toISOString()
    let str = dateString.replace("T", " ")
    str = str.replace("Z", " ")
    str = str.split(".")[0]
    str = str.split(" ")[0]
    return str
}

export function dateToStringHMS (date: Date) {
    let dateString = date.toISOString()
    let str = dateString.replace("T", " ")
    str = str.replace("Z", " ")
    str = str.split(".")[0]
    str = str.split(" ")[1]
    return str
}

export function recoveryYMDHMSStringToDate (str: string) {
    let dataString = str.replace(" ", "T")
    dataString = dataString +"Z"
    return new Date(dataString)
}