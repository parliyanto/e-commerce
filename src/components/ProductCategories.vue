<template>
  <section class="bg-gray-100 py-16">
    <div class="container mx-auto px-6 text-center">
      <!-- Title -->
      <h2 class="text-3xl font-bold text-gray-800">Product Categories</h2>
      <p class="text-gray-600 mt-2">
        Jelajahi berbagai kategori produk kelistrikan berkualitas tinggi
      </p>

      <!-- Grid -->
      <div class="mt-12 grid gap-6 md:grid-cols-4">
        <!-- Card 1 -->
        <div
          class="bg-white rounded-lg shadow p-6 transform transition duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
        >
          <div
            class="w-12 h-12 flex items-center justify-center mx-auto rounded-lg bg-blue-50 transition-transform duration-300 hover:rotate-12"
          >
            <i class="fas fa-bolt text-blue-600 text-xl"></i>
          </div>
          <h3 class="mt-4 font-semibold text-gray-800">
            MCB (Miniature Circuit Breaker)
          </h3>
          <p class="text-gray-600 text-sm mt-1">
            Pemutus arus otomatis untuk proteksi instalasi listrik
          </p>
          <p class="mt-3 font-bold text-blue-900">150+ Products</p>
        </div>

        <!-- Card 2 -->
        <div
          class="bg-white rounded-lg shadow p-6 transform transition duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
        >
          <div
            class="w-12 h-12 flex items-center justify-center mx-auto rounded-lg bg-green-50 transition-transform duration-300 hover:rotate-12"
          >
            <i class="fas fa-cog text-green-600 text-xl"></i>
          </div>
          <h3 class="mt-4 font-semibold text-gray-800">
            MCCB (Molded Case Circuit Breaker)
          </h3>
          <p class="text-gray-600 text-sm mt-1">
            Circuit breaker untuk aplikasi industri dan komersial
          </p>
          <p class="mt-3 font-bold text-blue-900">85+ Products</p>
        </div>

        <!-- Card 3 -->
        <div
          class="bg-white rounded-lg shadow p-6 transform transition duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
        >
          <div
            class="w-12 h-12 flex items-center justify-center mx-auto rounded-lg bg-orange-50 transition-transform duration-300 hover:rotate-12"
          >
            <i class="fas fa-wave-square text-orange-600 text-xl"></i>
          </div>
          <h3 class="mt-4 font-semibold text-gray-800">Contactor</h3>
          <p class="text-gray-600 text-sm mt-1">
            Kontaktor elektromagnetik untuk switching motor dan beban
          </p>
          <p class="mt-3 font-bold text-blue-900">120+ Products</p>
        </div>

        <!-- Card 4 -->
        <div
          class="bg-white rounded-lg shadow p-6 transform transition duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
        >
          <div
            class="w-12 h-12 flex items-center justify-center mx-auto rounded-lg bg-purple-50 transition-transform duration-300 hover:rotate-12"
          >
            <i class="fas fa-chart-line text-purple-600 text-xl"></i>
          </div>
          <h3 class="mt-4 font-semibold text-gray-800">Digital Meter</h3>
          <p class="text-gray-600 text-sm mt-1">
            Meter digital untuk monitoring parameter listrik
          </p>
          <p class="mt-3 font-bold text-blue-900">65+ Products</p>
        </div>
      </div>
    </div>
  </section>
</template>
