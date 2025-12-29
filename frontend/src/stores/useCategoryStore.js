import { defineStore } from "pinia"
import axios from "axios"

export const useCategoryStore = defineStore("categories", {
  state: () => ({
    categories: [],
  }),
  persist: true,
  actions: {
    async fetchCategories() {
      // prevent refetching if already loaded
      if (this.categories.length) return

      try {
        const response = await axios.get("http://127.0.0.1:8000/api/categories")
        this.categories = response.data.data
      } catch (err) {
        console.log(error)
      }
    },
  },
})
