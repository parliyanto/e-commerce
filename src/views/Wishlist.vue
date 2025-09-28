<template>
  <div class="container mx-auto px-6 py-16">
    <h1 class="text-3xl font-bold mb-8">Your Wishlist</h1>

    <div v-if="store.items.length === 0" class="text-center text-gray-500">
      <p>Wishlist kamu masih kosong 😢</p>
      <router-link
        to="/products"
        class="mt-4 inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
      >
        Lihat Produk
      </router-link>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Produk List (2 kolom) -->
      <div class="lg:col-span-2 grid gap-6 grid-cols-1 sm:grid-cols-2">
        <div
          v-for="(product, index) in store.items"
          :key="index"
          class="bg-white rounded-lg shadow hover:shadow-lg transition flex flex-col"
        >
          <!-- Gambar -->
          <div class="h-40 flex items-center justify-center bg-gray-100 rounded-t-lg">
            <img :src="product.image" alt="product" class="h-full object-contain" />
          </div>

          <!-- Info -->
          <div class="p-4 flex flex-col flex-grow">
            <h3 class="font-semibold text-gray-800">{{ product.name }}</h3>
            <p class="text-blue-900 font-bold mt-1">Rp {{ product.price.toLocaleString() }}</p>
            <p class="text-xs text-gray-500">Qty: {{ product.qty }}</p>

            <!-- Tombol -->
            <div class="mt-auto flex justify-between gap-2">
              <button
                @click="remove(product.name)"
                class="bg-red-600 text-white py-2 px-3 rounded-md hover:bg-red-500 text-sm w-1/2"
              >
                Remove
              </button>
              <button
                class="bg-blue-900 text-white py-2 px-3 rounded-md hover:bg-blue-800 text-sm w-1/2"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary (1 kolom kanan) -->
      <div class="bg-white p-6 rounded-lg shadow-md h-fit sticky top-24">
        <h2 class="text-xl font-semibold mb-4">Order Summary</h2>
        <div class="flex justify-between text-gray-700">
          <span>Total Items:</span>
          <span>{{ totalItems }}</span>
        </div>
        <div class="flex justify-between text-gray-700 mt-2">
          <span>Total Price:</span>
          <span class="font-bold text-blue-900">Rp {{ totalPrice.toLocaleString() }}</span>
        </div>
        <button
          class="mt-6 w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-500 transition"
        >
          Proceed to Checkout →
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useWishlistStore } from "../stores/wishlist";
import { computed } from "vue";

const store = useWishlistStore();

const remove = (name) => {
  store.removeItem(name);
};

const totalItems = computed(() => store.items.length);
const totalPrice = computed(() =>
  store.items.reduce((sum, item) => sum + item.price * item.qty, 0)
);
</script>
