// LocalStorage management for cart and orders - Only purchasing, no rentals

export interface CartItem {
  id: number
  titulo: string
  precio: number
  cantidad: number
  imagen: string
  isbn: string
}

export interface Order {
  numeroTransaccion: string
  fecha: string
  items: CartItem[]
  total: number
  cliente: string
}

export const storageService = {
  getCart: (): CartItem[] => {
    if (typeof window === "undefined") return []
    const cart = localStorage.getItem("cart")
    return cart ? JSON.parse(cart) : []
  },

  setCart: (cart: CartItem[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("cart", JSON.stringify(cart))
  },

  addToCart: (
    item: Omit<CartItem, "titulo" | "imagen" | "isbn"> & { titulo: string; imagen: string; isbn: string },
  ) => {
    const cart = storageService.getCart()
    const existing = cart.find((c) => c.id === item.id)
    if (existing) {
      existing.cantidad += item.cantidad
    } else {
      cart.push(item as CartItem)
    }
    storageService.setCart(cart)
  },

  removeFromCart: (id: number) => {
    const cart = storageService.getCart()
    const filtered = cart.filter((c) => c.id !== id)
    storageService.setCart(filtered)
  },

  clearCart: () => {
    if (typeof window === "undefined") return
    localStorage.setItem("cart", JSON.stringify([]))
  },

  getOrders: (): Order[] => {
    if (typeof window === "undefined") return []
    const orders = localStorage.getItem("orders")
    return orders ? JSON.parse(orders) : []
  },

  addOrder: (order: Order) => {
    const orders = storageService.getOrders()
    orders.push(order)
    if (typeof window === "undefined") return
    localStorage.setItem("orders", JSON.stringify(orders))
  },
}
