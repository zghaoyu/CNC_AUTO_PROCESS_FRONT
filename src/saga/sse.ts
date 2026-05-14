import { call } from "redux-saga/effects"
import { api } from ".."
import { ResponseGenerator } from "."

export function* getSSE() {
    try {
        // yield api.sse.sseTestRetrieve().then(res => {
        
        //     const see = new EventSource(res.data as any)
        //     see.onmessage = (msg) => {
        
        //     }
        // })

    } catch (error) {
        
    }
}