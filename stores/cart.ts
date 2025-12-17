import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
    state: () => ({
        items: [] as Array<{ item: any; quantity: number }>,
        isCartOpen: false
    }),
    getters: {
        totalPrice: (state) => {
            return state.items.reduce((total, i) => total + (i.item.price * i.quantity), 0)
        },
        totalItems: (state) => {
            return state.items.reduce((total, i) => total + i.quantity, 0)
        },
        whatsAppMessage: (state) => {
            let message = "Hola, me gustaría hacer un pedido:\n\n"
            state.items.forEach(i => {
                message += `- ${i.quantity}x ${i.item.es} (${i.item.zh}) - ${(i.item.price * i.quantity).toFixed(2)}€\n`
            })
            // Add total
            const total = state.items.reduce((acc, i) => acc + (i.item.price * i.quantity), 0)
            message += `\nTotal: ${total.toFixed(2)}€\n\n`
            message += "Gracias!"
            return encodeURIComponent(message)
        }
    },
    actions: {
        addItem(item: any) {
            const existing = this.items.find(i => i.item.es === item.es)
            if (existing) {
                existing.quantity++
            } else {
                this.items.push({ item, quantity: 1 })
            }
            // this.isCartOpen = true
        },
        removeItem(item: any) {
            const existing = this.items.find(i => i.item.es === item.es)
            if (existing) {
                if (existing.quantity > 1) {
                    existing.quantity--
                } else {
                    this.items = this.items.filter(i => i.item.es !== item.es)
                }
            }
        },
        toggleCart() {
            this.isCartOpen = !this.isCartOpen
        },
        clearCart() {
            this.items = []
        }
    }
})
