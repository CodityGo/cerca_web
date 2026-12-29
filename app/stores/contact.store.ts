import { defineStore } from 'pinia'
import type { ContactMessageInput, EmptyData } from '@/types'
import { ENDPOINTS } from '@/utils/constants'

interface State {
  isSending: boolean
  isSent: boolean
}

export const useContactStore = defineStore('contact', {
  state: (): State => ({
    isSending: false,
    isSent: false,
  }),
  actions: {
    async sendMessage(input: ContactMessageInput) {
      this.isSending = true
      this.isSent = false
      try {
        const response = await useApiService<EmptyData, ContactMessageInput>({
          method: 'post',
          url: ENDPOINTS.CONTACT,
          typeHeader: 'access',
          data: input,
        })
        this.isSent = Boolean(useSearchItemJson('success', response))
        return response
      } finally {
        this.isSending = false
      }
    },
    reset() {
      this.isSent = false
    },
  },
  getters: {
    getIsSending: (state) => state.isSending,
    getIsSent: (state) => state.isSent,
  },
})
