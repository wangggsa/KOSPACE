<template>
  <div class="min-h-screen bg-white flex items-center justify-center">
    <div
      class="flex w-[1164px] "
    >
      <!-- Left Side: Form -->
      <div class="w-[50%] pr-16 flex flex-col">
        <h2 class="heading-2 font-medium mb-3 text-primary-500">
          Masuk ke Akun Anda
        </h2>
        <p class="mb-14 text-cneutral-500 body-3">
          Belum mempunyai akun?
          <a href="#" class="text-primary-500">Daftar</a>
        </p>

        <button
          class="flex items-center justify-center border border-primary-500 rounded-md py-2 mb-7 body-3 text-primary-500"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            class="w-5 h-5 mr-2"
          />
          Masuk dengan Google
        </button>

        <div class="flex items-center mb-7">
          <hr class="flex-grow border border-cneutral-100" />
          <span class="px-4 text-cneutral-500 body-3">Atau dengan Email</span>
          <hr class="flex-grow border border-cneutral-100" />
        </div>

        <form class="flex flex-col gap-8">
          <label class="block body-3">
            <span class="text-primary-500">Email</span>
            <div class="relative mt-1">
              <Mail
                class="absolute left-4 top-1/2 -translate-y-1/2 text-cneutral-500 w-5 h-5"
              />
              <input
                type="email"
                placeholder="Masukkan alamat Email"
                class="w-full pl-12 pr-4 py-4 border border-cneutral-200 rounded-xl"
              />
            </div>
          </label>

          <label class="block body-3">
            <span class="text-primary-500">Kata sandi</span>
            <div class="relative mt-1">
              <LockKeyhole
                class="absolute left-4 top-1/2 -translate-y-1/2 text-cneutral-500 w-5 h-5"
              />
              <input
                :type="showPassword ? 'text' : 'password'"
                placeholder="Masukkan kata sandi"
                class="w-full pl-12 pr-10 py-4 border border-cneutral-200 rounded-xl"
              />
              <span
                class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                @click="togglePassword"
              >
                <component
                  :is="showPassword ? EyeOff : Eye"
                  class="w-5 h-5 text-cneutral-500"
                />
              </span>
            </div>
          </label>

          <div class="flex justify-end text-sm body-3">
            <a href="#" class="text-primary-500">Lupa kata sandi?</a>
          </div>

          <button
            type="submit"
            class="w-full bg-primary-500 text-white py-4 rounded-md button-text"
          >
            Masuk
          </button>
        </form>
      </div>

      <!-- Right Side: Image -->
      <div class="w-[50%] pl-16">
        <img
          src="@/assets/image/kos-1.png"
          alt="Login Image"
          class="w-[562px] h-[585px] object-cover rounded-xl"
        />
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref } from "vue";
import { Mail, LockKeyhole, Eye, EyeOff } from "lucide-vue-next";

const showPassword = ref(false);
const togglePassword = () => {
  showPassword.value = !showPassword.value;
};
</script>
