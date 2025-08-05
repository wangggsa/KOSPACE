<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
  >
    <div
      class="bg-white rounded-xl p-8 w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto"
    >
      <div class="flex items-center justify-between mb-14">
        <h2 class="heading-1">Tambah Pemasukan</h2>
        <button
          @click="$emit('close')"
          class="text-gray-400 hover:text-gray-600"
        >
          <XIcon class="w-6 h-6" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-14">
        <div class="space-y-2">
          <label for="date" class="block heading-4">Tanggal</label>
          <input
            id="date"
            v-model="formData.date"
            type="date"
            placeholder="Pilih Tanggal"
            class="w-full px-4 py-3 border border-cneutral-100 rounded-xl"
          />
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
        </div>

        <div class="space-y-2">
          <label class="block heading-4">Kategori</label>
          <div class="flex flex-wrap gap-3">
            <button
              v-for="category in categories"
              :key="category"
              type="button"
              @click="formData.category = category"
              :class="[
                'px-4 py-2 rounded-xl button-text',
                formData.category === category
                  ? 'border border-primary-500 text-primary-500'
                  : 'bg-primary-500 text-white',
              ]"
            >
              {{ category }}
            </button>
          </div>
          <p class="body-3 opacity-50">Pilih kategori pemasukann.</p>
        </div>

        <div class="space-y-2">
          <label class="block heading-4">Akun Tujuan</label>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="method in paymentMethods"
              :key="method"
              type="button"
              @click="formData.paymentMethod = method"
              :class="[
                'px-4 py-2 rounded-xl button-text',
                formData.paymentMethod === method
                  ? 'border border-primary-500 text-primary-500'
                  : 'bg-primary-500 text-white',
              ]"
            >
              {{ method }}
            </button>
          </div>
          <p class="body-3 opacity-50">
            Pilih akun yang dituju.
          </p>
        </div>

        <div class="space-y-2">
          <label for="notes" class="block heading-4"
            >Catatan</label
          >
          <textarea
            id="notes"
            v-model="formData.notes"
            placeholder="Tambah Catatan (opsional)"
            rows="3"
            class="w-full px-4 py-3 border border-cneutral-100 rounded-xl"
          ></textarea>
        </div>

        <div class="space-y-2">
          <label for="photo" class="block heading-4"
            >Photo</label
          >
          <input
            id="photo"
            type="file"
            accept="image/*"
            @change="handleFileChange"
            class="w-full px-4 py-3 border border-cneutral-100 rounded-xl"
          />
          <p class="text-sm text-gray-600">
            Unggah Bukti Pemasukan (opsional)
          </p>
        </div>

        <div class="flex gap-3 pt-4">
          <button
            type="button"
            @click="$emit('close')"
            class="flex-1 px-4 py-4 border border-primary-500 rounded-xl"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="flex-1 px-4 py-4 bg-primary-500 text-white rounded-xl"
          >
            Save Transaction
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { XIcon } from "lucide-vue-next";

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
});

defineEmits(["close"]);

const categories = ["Food", "Bills", "Rent", "Entertainment", "Other"];
const paymentMethods = ["ATM", "E-Money", "Cash"];

const formData = reactive({
  date: "",
  amount: "",
  category: "Food",
  paymentMethod: "ATM",
  notes: "",
  photo: null,
});

const handleFileChange = (event) => {
  formData.photo = event.target.files[0];
};

const handleSubmit = () => {
  console.log("Form submitted:", formData);
  // Handle form submission logic here
};
</script>
