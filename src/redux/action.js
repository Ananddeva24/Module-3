// Action Types
export const ADD_USER = 'ADD_USER'
export const UPDATE_USER = 'UPDATE_USER'
export const DELETE_USER = 'DELETE_USER'
export const SET_USERS = 'SET_USERS' // for hydration from storage


// Action Creators
export const addUser = (payload) => ({ type: ADD_USER, payload })
export const updateUser = (payload) => ({ type: UPDATE_USER, payload })
export const deleteUser = (id) => ({ type: DELETE_USER, payload: id })
export const setUsers = (payload) => ({ type: SET_USERS, payload })