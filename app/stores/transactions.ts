import { defineStore } from 'pinia'
import type { Transaction } from '~~/types/Transaction'

export const useTransactionStore = defineStore('transactions', {
    state: () => ({
        transactions: [] as Transaction[],
    }),

    actions: {
        async fetchTransactions(): Promise<void> {
            try {
                const response = await fetch('http://localhost:4000/api/transactions', {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                })

                const data = await response.json()

                console.log("API RESPONSE =", data)

                if (!data.data?.transactions) {
                    console.error("Format invalide :", data)
                    return
                }

                this.transactions = data.data.transactions

            } catch (error) {
                console.error('Failed to fetch transactions:', error)
            }
        }
    }
})
