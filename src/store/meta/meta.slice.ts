import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { TicketStatusAndPariority } from '../../types/meta';


export type MetaState = {
    statuses: TicketStatusAndPariority[];
    priorities: TicketStatusAndPariority[];
    loading: boolean;
    error: string | null;
};
const initialState: MetaState = {
    statuses: [],
    priorities: [],
    loading: false,
    error: null,
};
const metaSlice = createSlice({
    name: 'meta',
    initialState,
    reducers: {
        metaStart(state) {
            state.loading = true;
            state.error = null;
        },
        setStatuses(state, action: PayloadAction<TicketStatusAndPariority[]>) {
            state.statuses = action.payload;
            state.loading = false;
        },
        setPriorities(state, action: PayloadAction<TicketStatusAndPariority[]>) {
            state.priorities = action.payload;
            state.loading = false;
        },
        metaFailure(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { setStatuses, setPriorities, metaFailure, metaStart } = metaSlice.actions;
export default metaSlice.reducer;






