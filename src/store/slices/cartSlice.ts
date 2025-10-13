import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../store'

export interface CartItem {
  id: string
  title: string
  image: string
  price: number
  quantity: number
  weight: string
  articleNumber: string
  inStock: boolean
  stock?: number
}

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: []
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      const existingItem = state.items.find(item => item.id === action.payload.id)
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
    },
    removeItem: (state, action: PayloadAction<{ id: string }>) => {
      const existingItem = state.items.find(item => item.id === action.payload.id)
      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1
      }
    },
    clearItem: (state, action: PayloadAction<{ id: string }>) => {
      state.items = state.items.filter(item => item.id !== action.payload.id)
    },
    clearCart: (state) => {
      state.items = []
    }
  }
})

export const { addItem, removeItem, clearItem, clearCart } = cartSlice.actions

export const selectCartItems = (state: RootState) => state.cart.items
export const selectCartTotal = (state: RootState) => 
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
export const selectCartQuantity = (state: RootState) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0)
export const selectItemQuantity = (state: RootState, itemId: string) =>
  state.cart.items.find(item => item.id === itemId)?.quantity || 0

export const cartReducer = cartSlice.reducer