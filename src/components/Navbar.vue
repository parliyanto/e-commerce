<template>
  <header
    class="bg-white/80 backdrop-blur-md border-b fixed top-0 left-0 right-0 z-50"
  >
    <div class="container mx-auto px-6 py-4 flex items-center justify-between">
      <!-- Logo -->
      <div class="flex items-center gap-2">
        <div
          class="bg-blue-600 text-white font-bold rounded-md w-8 h-8 flex items-center justify-center"
        >
          E
        </div>
        <span class="text-xl font-semibold">ElectroStore</span>
      </div>

      <!-- Menu Desktop -->
      <nav class="hidden md:flex gap-8 text-gray-700 font-medium">
        <router-link to="/" class="hover:text-blue-600">Home</router-link>
        <router-link to="/products" class="hover:text-blue-600">Products</router-link>
        <router-link to="/categories" class="hover:text-blue-600">Categories</router-link>
        <router-link to="/about" class="hover:text-blue-600">About</router-link>
      </nav>

      <!-- Right Side -->
      <div class="flex items-center gap-4">
        <!-- Search (Desktop) -->
        <div class="relative hidden md:block group">
          <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            placeholder="Search electrical products..."
            class="border rounded-full pl-10 pr-4 py-1 w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- Icon User -->
        <router-link
          to="/login"
          class="text-gray-600 hover:text-blue-600 text-lg transform transition duration-300 hover:scale-110 hover:rotate-6"
        >
          <i class="fas fa-user"></i>
        </router-link>


        <!-- Icon Cart -->
        <router-link
          to="/wishlist"
          class="text-gray-600 hover:text-blue-600 active:scale-90 focus:scale-90 
                text-lg transform transition duration-300"
        >
          <i class="fas fa-shopping-cart"></i>
        </router-link>


        <!-- Hamburger (Mobile) -->
        <button
          @click="isOpen = !isOpen"
          class="md:hidden flex flex-col justify-center items-center w-8 h-8 relative"
        >
          <!-- Line 1 -->
          <span
            :class="[
              'block w-6 h-0.5 bg-gray-800 rounded transition-all duration-300',
              isOpen ? 'rotate-45 translate-y-2' : ''
            ]"
          ></span>
          <!-- Line 2 -->
          <span
            :class="[
              'block w-6 h-0.5 bg-gray-800 rounded my-1 transition-all duration-300',
              isOpen ? 'opacity-0' : 'opacity-100'
            ]"
          ></span>
          <!-- Line 3 -->
          <span
            :class="[
              'block w-6 h-0.5 bg-gray-800 rounded transition-all duration-300',
              isOpen ? '-rotate-45 -translate-y-2' : ''
            ]"
          ></span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div
      v-if="isOpen"
      class="md:hidden bg-white border-t shadow-lg absolute top-full left-0 right-0 flex flex-col items-center py-4 gap-4 animate-slide-down full"
    >
      <router-link to="/" class="hover:text-blue-600">Home</router-link>
      <router-link to="/products" class="hover:text-blue-600">Products</router-link>
      <router-link to="/categories" class="hover:text-blue-600">Categories</router-link>
      <router-link to="/about" class="hover:text-blue-600">About</router-link>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";
const isOpen = ref(false);
</script>

<style>
@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-slide-down {
  animation: slide-down 0.3s ease-out;
}
</style>
