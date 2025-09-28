import { defineStore } from "pinia";
import { ref } from "vue";

export const useWishlistStore = defineStore("wishlist", () => {
  const items = ref([]);

  function addItem(product) {
    const exist = items.value.find((p) => p.name === product.name);
    if (exist) {
      exist.qty += 1;
    } else {
      items.value.push({ ...product, qty: 1 });
    }
  }

  function removeItem(name) {
    items.value = items.value.filter((p) => p.name !== name);
  }

  return { items, addItem, removeItem };
});
