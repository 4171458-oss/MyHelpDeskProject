// tickets selectors
import { createSelector } from '@reduxjs/toolkit'
import type { RootState as R } from '../index'

import type { TicketsState } from './tickets.slice'

const selectTicketsState = (state: R): TicketsState => state.tickets || {}

export const selectAllTickets = createSelector(
    selectTicketsState,
    (tickets) => tickets?.items || []
)
export const selectSelectedTicket = createSelector(selectTicketsState, (tickets) => tickets?.selectedTicket || null)
export const selectTicketsLoading = createSelector(selectTicketsState, (tickets) => tickets?.loading || false)
export const selectTicketsError = createSelector(selectTicketsState, (tickets) => tickets?.error || null)
