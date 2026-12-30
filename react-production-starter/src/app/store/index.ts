import { combineSlices, configureStore } from '@reduxjs/toolkit'
import { api } from '../../shared/api'

// Add new feature slices here: combineSlices(api, ordersSlice)
const rootReducer = combineSlices(api)

/** A factory, so every test can start from a clean store. */
export function makeStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(api.middleware),
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = AppStore['dispatch']
