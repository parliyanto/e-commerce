<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
      <!-- Title -->
      <h2 class="text-2xl font-bold text-center text-gray-800">Welcome Back 👋</h2>
      <p class="text-gray-500 text-center mt-2">Login to your account</p>

      <!-- Form -->
      <form class="mt-6 space-y-4" @submit.prevent="login">
        <!-- Email -->
        <div>
          <label class="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            v-model="email"
            placeholder="your@email.com"
            required
            class="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <!-- Password -->
        <div>
          <label class="block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            v-model="password"
            placeholder="********"
            required
            class="mt-1 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <!-- Remember & Forgot -->
        <div class="flex items-center justify-between text-sm">
          <label class="flex items-center gap-2">
            <input type="checkbox" class="form-checkbox text-blue-600" />
            Remember me
          </label>
          <a href="#" class="text-blue-600 hover:underline">Forgot password?</a>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>

      <!-- Divider -->
      <div class="flex items-center my-6">
        <hr class="flex-grow border-gray-300" />
        <span class="px-2 text-gray-400 text-sm">OR</span>
        <hr class="flex-grow border-gray-300" />
      </div>

      <!-- Social Login -->
      <div class="flex gap-4">
        <button
          class="flex-1 border py-2 rounded-md hover:bg-gray-100 transition flex items-center justify-center gap-2"
        >
          <i class="fab fa-google text-red-500"></i> Google
        </button>
        <button
          class="flex-1 border py-2 rounded-md hover:bg-gray-100 transition flex items-center justify-center gap-2"
        >
          <i class="fab fa-facebook text-blue-600"></i> Facebook
        </button>
      </div>

      <!-- Register -->
      <p class="text-center text-sm text-gray-600 mt-6">
        Don't have an account?
        <a href="#" class="text-blue-600 font-semibold hover:underline">Register</a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const email = ref("");
const password = ref("");

const login = () => {
  console.log("Email:", email.value, "Password:", password.value);
  alert("Login berhasil (dummy action)!");
};
</script>
