<template>
  <div>
    <h2>Your Cart</h2>
    <div v-if="cart.length === 0" class="alert alert-info text-center">
      Your cart is empty.
    </div>
    <div v-else>
      <div class="table-responsive">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in cart" :key="item.id">
              <td>{{ item.title }}</td>
              <td>${{ item.price }}</td>
              <td>
                <button
                  class="btn btn-outline-secondary btn-sm"
                  @click="updateQuantity(item.id, item.quantity - 1)"
                >
                  -
                </button>
                {{ item.quantity }}
                <button
                  class="btn btn-outline-secondary btn-sm"
                  @click="updateQuantity(item.id, item.quantity + 1)"
                >
                  +
                </button>
              </td>
              <td>
                <button
                  class="btn btn-danger btn-sm"
                  @click="removeFromCart(item.id)"
                >
                  Remove
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h4 class="text-end mt-3">Total: ${{ totalPrice }}</h4>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue';
import { cart, removeFromCart, updateQuantity } from '../store';

export default {
  name: 'Cart',
  setup() {
    const totalPrice = computed(() =>
      cart.value
        .reduce((total, item) => total + item.price * item.quantity, 0)
        .toFixed(2)
    );

    return {
      cart,
      removeFromCart,
      updateQuantity,
      totalPrice,
    };
  },
};
</script>