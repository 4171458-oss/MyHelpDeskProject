// יצוא Provider + hooks (אם Redux) או Context Provider
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './auth/auth.slice'
import ticketsReducer from './tickets/tickets.slice'
import metaReducer from './meta/meta.slice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    tickets: ticketsReducer,
    meta: metaReducer
  },
})

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;