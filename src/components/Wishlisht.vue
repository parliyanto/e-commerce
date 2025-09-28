<template>
  <section class="container mx-auto px-6 py-16">
    <!-- Title -->
    <h2 class="text-3xl font-bold text-gray-800 mb-8">Your Wishlist</h2>

    <div class="grid md:grid-cols-3 gap-8">
      <!-- Wishlist Items -->
      <div class="md:col-span-2 space-y-6">
        <div
          v-for="(item, index) in wishlist"
          :key="index"
          class="flex items-center gap-6 bg-white rounded-lg shadow p-4 hover:shadow-lg transition"
        >
          <!-- Product Image -->
          <img
            :src="item.image"
            alt="product"
            class="w-20 h-20 object-contain rounded-md"
          />

          <!-- Product Info -->
          <div class="flex-1">
            <h3 class="font-semibold text-lg text-gray-800">
              {{ item.name }}
            </h3>
            <p class="text-gray-600">Rp {{ item.price.toLocaleString() }}</p>

            <!-- Quantity -->
            <div class="flex items-center gap-2 mt-2">
              <button
                @click="decreaseQty(index)"
                class="px-2 py-1 border rounded hover:bg-gray-100"
              >-</button>
              <span>{{ item.qty }}</span>
              <button
                @click="increaseQty(index)"
                class="px-2 py-1 border rounded hover:bg-gray-100"
              >+</button>
            </div>
          </div>

          <!-- Remove Button -->
          <button
            @click="removeItem(index)"
            class="text-red-500 hover:text-red-700 text-sm"
          >
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="bg-white rounded-lg shadow p-6 h-fit sticky top-24">
        <h3 class="text-xl font-bold mb-4">Order Summary</h3>
        <div class="flex justify-between text-gray-700 mb-2">
          <span>Subtotal</span>
          <span>Rp {{ subtotal.toLocaleString() }}</span>
        </div>
        <div class="flex justify-between text-gray-700 mb-2">
          <span>Discount</span>
          <span>- Rp {{ discount.toLocaleString() }}</span>
        </div>
        <div class="flex justify-between text-gray-900 font-bold text-lg border-t pt-4">
          <span>Total</span>
          <span>Rp {{ total.toLocaleString() }}</span>
        </div>

        <!-- Checkout Button -->
        <button
          class="w-full mt-6 bg-blue-900 text-white py-3 rounded-md hover:bg-blue-800 transition"
        >
          Proceed to Checkout →
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";

const wishlist = ref([
  {
    name: "MCB 1P 16A Schneider",
    price: 85000,
    qty: 1,
    image: "/img/product1.png",
  },
  {
    name: "Digital Meter PM2130 Schneider",
    price: 1250000,
    qty: 2,
    image: "/img/product4.png",
  },
]);

const discount = ref(50000); // contoh diskon

const subtotal = computed(() =>
  wishlist.value.reduce((acc, item) => acc + item.price * item.qty, 0)
);

const total = computed(() => subtotal.value - discount.value);

const increaseQty = (index) => {
  wishlist.value[index].qty++;
};

const decreaseQty = (index) => {
  if (wishlist.value[index].qty > 1) wishlist.value[index].qty--;
};

const removeItem = (index) => {
  wishlist.value.splice(index, 1);
};
</script>
