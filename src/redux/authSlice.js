import {createSlice} from '@reduxjs/toolkit'
const initialState = {
user: null,
token: null,
username: null,
isAdmin: false
}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login:(state,action) => { /*obe funkcije menjaju state */
            state.user = action.payload.others
            state.token = action.payload.token
            state.isAdmin = action.payload.isAdmin;
            //state.username = action.payload.username;
        },
        register:(state,action) => {
            state.user = action.payload.others
            state.token = action.payload.token
            state.isAdmin = action.payload.isAdmin;
           // state.username = action.payload.username;
        },
        logout: (state) =>{
            state.user = null
            state.token = null
           // state.username = null
            state.isAdmin = false
            localStorage.clear()
        }
    }
})
export const {login, register, logout} = authSlice.actions
export default authSlice.reducer


//store is component of several slices, each slice sadrzi specifican login(auth slice za auth...)
