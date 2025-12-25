// items + selected + loading/error
import { createSlice,type  PayloadAction } from "@reduxjs/toolkit"
import type { Ticket } from "../../types/ticket"
export interface TicketsState {
    items: Ticket[]
    selectedTicket: Ticket | null
    loading: boolean
    error: string | null
}
const initialState: TicketsState = {
    items: [],
    selectedTicket: null,
    loading: false,
    error: null,
}
const ticketsSlice = createSlice({
    name: "tickets",
    initialState,
    reducers: {
        ticketsStart:(state)=>{
            state.loading=true
                 state.error = null
        },
        setTickets(state, action: PayloadAction<Ticket[]>) {
            state.items = action.payload
            state.loading= false
        },
        setSelectedTicket(state, action: PayloadAction<Ticket | null>) {
            state.selectedTicket = action.payload
         
        },
    ticketsFailure:(state,action:PayloadAction<string>)=>{
        state.loading=false
        state.error=action.payload

    }
    }
})  
export const { setTickets, setSelectedTicket,ticketsFailure, ticketsStart } = ticketsSlice.actions
export default ticketsSlice.reducer
