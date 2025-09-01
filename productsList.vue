<template>
  <div>
    <h2 class="mb-4">Products</h2>
    <div class="mb-3">
      <input
        v-model="searchQuery"
        type="text"
        class="form-control form-floating"
        placeholder="Search products..."
        aria-label="Search"
      />
    </div>
    <div class="row row-cols-1 row-cols-md-3 g-4">
      <div v-for="product in filteredProducts" :key="product.id" class="col">
        <div class="card h-100">
          <img :src="product.image" class="card-img-top" :alt="product.title" style="height: 200px; object-fit: contain;" />
          <div class="card-body">
            <h5 class="card-title">{{ product.title }}</h5>
            <p class="card-text">${{ product.price }}</p>
            <button class="btn btn-primary w-100" @click="addToCart(product)">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { addToCart } from '../store';

export default {
  name: 'Products',
  setup() {
    const products = ref([]);
    const searchQuery = ref('');

    const filteredProducts = computed(() =>
      products.value.filter(product =>
        product.title.toLowerCase().includes(searchQuery.value.toLowerCase())
      )
    );

    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        products.value = await response.json();
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    onMounted(fetchProducts);

    return {
      products,
      searchQuery,
      filteredProducts,
      addToCart,
    };
  },
};
</script>