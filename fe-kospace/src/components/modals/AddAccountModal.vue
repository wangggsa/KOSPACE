<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
  >
    <div
      class="bg-white rounded-xl p-8 w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto"
    >
      <div class="flex items-center justify-between mb-14">
        <h2 class="heading-1">Tambah Akun</h2>
        <button
          @click="$emit('close')"
          class="text-gray-400 hover:text-gray-600"
        >
          <XIcon class="w-6 h-6" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-14">
        <div class="space-y-2">
          <label for="accountName" class="block heading-4">Nama Akun</label>
          <input
            id="accountName"
            v-model="formData.accountName"
            type="text"
            placeholder="Masukkan Nama Akun"
            class="w-full px-4 py-3 border border-cneutral-100 rounded-xl"
          />
        </div>

        <div class="space-y-2">
          <label for="amount" class="block heading-4">Jumlah Saldo</label>
          <input
            id="amount"
            v-model="formData.amount"
            type="number"
            placeholder="Masukkan Jumlah"
            class="w-full px-4 py-3 border border-cneutral-100 rounded-xl"
          />
          <p class="body-3 opacity-50">
            Masukkan jumlah total saldo.
          </p>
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
import { reactive } from "vue";
import { XIcon } from "lucide-vue-next";

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
});

defineEmits(["close"]);

const accountTypes = ["ATM", "E-Money", "Cash"];

const formData = reactive({
  accountType: "ATM",
  accountName: "",
  amount: "",
  notes: "",
});

const handleSubmit = () => {
  console.log("Form submitted:", formData);
  // Handle form submission logic here
};
</script>
