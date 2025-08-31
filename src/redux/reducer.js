import { ADD_USER, UPDATE_USER, DELETE_USER, SET_USERS } from './action'


const initialState = {
    users: [] // {id, firstname, lastname, email, phone}
}


export default function reducer(state = initialState, action) {
    switch (action.type) {
        case SET_USERS: {
            return { ...state, users: action.payload || [] }
        }
        case ADD_USER: {
            const next = [...state.users, action.payload]
            return { ...state, users: next }
        }
        case UPDATE_USER: {
            const { id, ...rest } = action.payload
            const next = state.users.map((u) => (u.id === id ? { ...u, ...rest } : u))
            return { ...state, users: next }
        }
        case DELETE_USER: {
            const next = state.users.filter((u) => u.id !== action.payload)
            return { ...state, users: next }
        }
        default:
            return state
    }
}