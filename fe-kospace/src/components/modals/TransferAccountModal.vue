<template>
  <div v-if="show" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white rounded-xl p-8 w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between mb-14">
        <h2 class="heading-1">Transfer Antar Akun</h2>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
          <XIcon class="w-6 h-6" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-14">
        <div class="space-y-2">
          <label class="block heading-4">Akun Sumber</label>
          <div class="flex flex-wrap gap-3">
            <button
              v-for="type in accountTypes"
              :key="type"
              type="button"
              @click="formData.sourceAccount = type"
              :class="[
                'px-4 py-2 rounded-xl button-text',
                formData.sourceAccount === type
                  ? 'border border-primary-500 text-primary-500'
                  : 'bg-primary-500 text-white'
              ]"
            >
              {{ type }}
            </button>
          </div>
          <p class="body-3 opacity-50">Pilih akun asal untuk transfer.</p>
        </div>

        <div class="space-y-2">
          <label class="heading-4">Akun tujuan</label>
          <div class="flex flex-wrap gap-3">
            <button
              v-for="type in accountTypes"
              :key="type"
              type="button"
              @click="formData.destinationAccount = type"
              :class="[
                'px-4 py-2 rounded-xl button-text',
                formData.destinationAccount === type
                  ? 'bg-cneutral-100 text-white'
                  : 'bg-primary-500 text-white'
              ]"
            >
              {{ type }}
            </button>
          </div>
          <p class="body-3 opacity-50">Pilih akun tujuan transfer</p>
        </div>

        <div class="space-y-2">
          <label for="amount" class="block heading-4">Jumlah</label>
          <input
            id="amount"
            v-model="formData.amount"
            type="number"
            placeholder="Masukkan Jumlah"
            class="w-full px-4 py-3 border border-cneutral-100 rounded-xl"
          />
          <p class="text-sm text-gray-600">Jumlah total yang akan ditransfer.</p>
        </div>

        <div class="space-y-2">
          <label for="notes" class="block heading-4">Catatan</label>
          <textarea
            id="notes"
            v-model="formData.notes"
            placeholder="Tambah Catatan (opsional)"
            rows="3"
            class="w-full px-4 py-3 border border-cneutral-100 rounded-xl"
          ></textarea>
        </div>

        <div class="flex gap-3 pt-4">
          <button
            type="button"
            @click="$emit('close')"
            class="flex-1 px-4 py-4 border border-primary-500 rounded-xl"
          >
            Batal
          </button>
          <button
            type="submit"
            class="flex-1 px-4 py-4 bg-primary-500 text-white rounded-xl"
          >
            Transfer
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { XIcon } from 'lucide-vue-next'

defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])

const accountTypes = ['ATM', 'E-Money', 'Cash']

const formData = reactive({
  sourceAccount: 'ATM',
  destinationAccount: 'ATM',
  amount: '',
  notes: ''
})

const handleSubmit = () => {
  console.log('Form submitted:', formData)
  // Handle form submission logic here
}
</script>