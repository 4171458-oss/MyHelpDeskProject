import { createSelector } from '@reduxjs/toolkit'
import type { RootState as R } from '../index'
import type {MetaState} from './meta.slice'
import type { TicketStatusAndPariority } from '../../types/meta'
const selectMetaState = (state: R): MetaState => state.meta || {}

export const selectStatuses = createSelector(
    selectMetaState,
    (meta): TicketStatusAndPariority[] => meta?.statuses || []
)
export const selectPriorities = createSelector(
    selectMetaState,
    (meta): TicketStatusAndPariority[] => meta?.priorities || []
)

