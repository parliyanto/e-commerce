<template>
  <section class="bg-gradient-to-b from-white to-gray-50">
    <div class="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
      
      <!-- Section Kiri Deskripsi -->
      <div>
        <!-- Heading -->
        <h1 class="text-4xl md:text-5xl font-bold leading-tight">
          Professional <span class="text-blue-800">Electrical</span><br />
          Components
        </h1>
        <p class="mt-4 text-gray-600 text-lg">
          Supplier terpercaya untuk MCB, MCCB, Contactor, Digital Meter dan komponen kelistrikan berkualitas tinggi.
        </p>

        <!-- Buttons -->
        <div class="mt-6 flex gap-4">
          <button
            class="bg-blue-900 text-white px-6 py-3 rounded-md shadow transition transform hover:scale-105 hover:shadow-lg hover:bg-blue-800"
          >
            Shop Now →
          </button>
          <button
            class="border border-gray-300 px-6 py-3 rounded-md shadow transition transform hover:scale-105 hover:shadow-lg hover:bg-gray-100"
          >
            View Catalog
          </button>
        </div>

        <!-- Features -->
        <div class="mt-10 grid grid-cols-3 gap-4">
          <div
            class="flex flex-col items-center text-center transition transform hover:scale-110 hover:text-blue-800"
          >
            <i class="fas fa-bolt text-blue-700 text-2xl mb-2 transition-transform group-hover:rotate-12"></i>
            <h3 class="font-semibold text-sm">High Quality</h3>
          </div>
          <div
            class="flex flex-col items-center text-center transition transform hover:scale-110 hover:text-blue-800"
          >
            <i class="fas fa-shield-alt text-blue-700 text-2xl mb-2 transition-transform group-hover:rotate-12"></i>
            <h3 class="font-semibold text-sm">Certified</h3>
          </div>
          <div
            class="flex flex-col items-center text-center transition transform hover:scale-110 hover:text-blue-800"
          >
            <i class="fas fa-award text-blue-700 text-2xl mb-2 transition-transform group-hover:rotate-12"></i>
            <h3 class="font-semibold text-sm">Trusted</h3>
          </div>
        </div>
      </div>

      <!-- Section Kanan (Gambar & Badge) -->
      <div class="relative flex justify-center">
        <img
          src="/images/banner.jpg"
          alt="Electrical Components"
          class="rounded-lg shadow-lg max-h-[380px] object-cover transition-transform duration-500 hover:scale-105"
        />

        <!-- Badge -->
        <div
          class="absolute bottom-4 left-2 bg-blue-900 text-white px-4 py-2 rounded-md shadow animate-bounce-slow transition transform hover:scale-110"
        >
          <span class="font-bold text-xl">1000+</span>
          <div class="text-sm">Products</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Custom slow bounce untuk badge */
@keyframes bounce-slow {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.animate-bounce-slow {
  animation: bounce-slow 3s infinite;
}
</style>
