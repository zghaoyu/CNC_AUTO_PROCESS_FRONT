// const host = window.location.hostname
const host = '10.10.206.111'
// const host = '10.10.205.103'

//------------------------------------生产
const base_url = "http://" + host + ":8000"
const ws_url = "http://" + host + ":8000"
// -----------------------------------



//------------------------------------开发
// const ws_url = "http://" + host + ":8051"
// const base_url = "http://" + host + ":8051"
// -----------------------------------



sessionStorage.setItem('baseUrl', base_url)
sessionStorage.setItem('baseWS', ws_url)

//540629250019
