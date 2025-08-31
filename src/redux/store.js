import { legacy_createStore as createStore } from 'redux'
import reducer from './reducer'


const STORAGE_KEY = 'dashboard_users_v1'


function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return undefined
        const users = JSON.parse(raw)
        return { users }
    } catch {
        return undefined
    }
}


function saveState(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.users))
    } catch { }
}


const preloaded = loadState() || undefined
const store = createStore(reducer, preloaded)


// persist on every change ("real-time")
store.subscribe(() => {
    const state = store.getState()
    saveState(state)
})


export default store