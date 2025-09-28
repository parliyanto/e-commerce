<template>
  <section class="bg-white py-16">
    <div class="container mx-auto px-6">
      <!-- Title -->
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-800">Featured Products</h2>
        <p class="text-gray-600 mt-2">
          Komponen kelistrikan berkualitas tinggi dari brand terpercaya
        </p>
      </div>

      <!-- Product Grid -->
      <div class="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
        <div
          v-for="(product, index) in products"
          :key="index"
          class="bg-white rounded-lg shadow transition transform duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-xl relative flex flex-col h-full cursor-pointer"
        >
          <!-- Badges -->
          <div class="absolute top-2 left-2 transition-transform duration-300 hover:scale-110">
            <span v-if="product.isNew" class="bg-blue-900 text-white text-xs px-2 py-1 rounded-md">New</span>
          </div>
          <div class="absolute top-2 right-2 transition-transform duration-300 hover:scale-110">
            <span class="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md">{{ product.category }}</span>
          </div>

          <!-- Image -->
          <div class="h-40 flex items-center justify-center bg-gray-100 rounded-t-lg overflow-hidden">
            <img
              :src="product.image"
              alt="product"
              class="h-full object-contain transition-transform duration-500 hover:scale-110"
            />
          </div>

          <!-- Info -->
          <div class="p-4 flex flex-col flex-grow">
            <h3 class="font-semibold text-gray-800">{{ product.name }}</h3>

            <!-- Rating -->
            <div class="flex items-center text-yellow-400 text-sm mt-1">
              <i class="fas fa-star" v-for="i in 4" :key="i"></i>
              <i class="fas fa-star-half-alt"></i>
              <span class="text-gray-600 text-xs ml-2">({{ product.reviews }})</span>
            </div>

            <!-- Price -->
            <div class="mt-2">
              <p class="text-blue-900 font-bold">Rp {{ product.price.toLocaleString() }}</p>
              <p v-if="product.oldPrice" class="line-through text-sm text-gray-400">
                Rp {{ product.oldPrice.toLocaleString() }}
              </p>
              <p class="text-xs text-gray-500 mt-1">+ {{ product.points }} pts</p>
            </div>

            <!-- di tombol Add -->
        <button
          @click="addToWishlist(product)"
          class="mt-auto w-full bg-blue-900 text-white py-2 rounded-md flex items-center justify-center gap-2 hover:bg-blue-800"
        >
          <i class="fas fa-shopping-cart"></i> Add
        </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>


<script setup>
import { useWishlistStore } from "../stores/wishlist";

const store = useWishlistStore();
const addToWishlist = (product) => {
  store.addItem(product);
  alert(`${product.name} added to wishlist!`);
};
const products = [
  {
    name: "MCB 1P 16A Schneider",
    category: "MCB",
    image: "/public/images/mcb1.webp",
    price: 85000,
    oldPrice: 95000,
    points: 85,
    reviews: 24,
    isNew: true,
  },
  {
    name: "MCCB 3P 100A ABB",
    category: "MCCB",
    image: "/public/images/mcb2.webp",
    price: 750000,
    points: 750,
    reviews: 18,
  },
  {
    name: "Contactor LC1D18M7 Schneider",
    category: "Contactor",
    image: "/public/images/mcb3.webp",
    price: 320000,
    points: 320,
    reviews: 31,
  },
  {
    name: "Digital Meter PM2130 Schneider",
    category: "Digital Meter",
    image: "/public/images/mcb4.webp",
    price: 1250000,
    points: 1250,
    reviews: 12,
  },
  {
    name: "MCB 3P 25A ABB",
    category: "MCB",
    image: "/public/images/mcb5.webp",
    price: 185000,
    oldPrice: 210000,
    points: 185,
    reviews: 45,
  },
  {
    name: "Contactor A16-30-10 ABB",
    category: "Contactor",
    image: "/public/images/mcb6.webp",
    price: 285000,
    points: 285,
    reviews: 28,
  },
  {
    name: "MCB 2P 20A Legrand",
    category: "MCB",
    image: "/public/images/mcb7.webp",
    price: 125000,
    points: 125,
    reviews: 19,
  },
  {
    name: "Digital Meter ION7650 Schneider",
    category: "Digital Meter",
    image: "/public/images/mcb8.webp",
    price: 2100000,
    points: 2100,
    reviews: 8,
    isNew: true,
  },
  {
    name: "Digital Meter ION7650 Schneider",
    category: "Digital Meter",
    image: "/public/images/mcb9.webp",
    price: 2100000,
    points: 2100,
    reviews: 8,
    isNew: true,
  },
  {
    name: "Digital Meter ION7650 Schneider",
    category: "Digital Meter",
    image: "/public/images/mcb10.webp",
    price: 2100000,
    points: 2100,
    reviews: 8,
    isNew: true,
  },
];
</script>
