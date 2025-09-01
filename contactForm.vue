<template>
  <div>
    <h2>Contact Us</h2>
    <div v-if="successMessage" class="alert alert-success text-center">
      {{ successMessage }}
    </div>
    <form @submit.prevent="submitForm" class="needs-validation" novalidate>
      <div class="mb-3">
        <label for="name" class="form-label">Name</label>
        <input
          v-model="form.name"
          type="text"
          class="form-control"
          id="name"
          placeholder="Your name"
          required
        />
        <div v-if="errors.name" class="text-danger">{{ errors.name }}</div>
      </div>
      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input
          v-model="form.email"
          type="email"
          class="form-control"
          id="email"
          placeholder="Your email"
          required
        />
        <div v-if="errors.email" class="text-danger">{{ errors.email }}</div>
      </div>
      <div class="mb-3">
        <label for="message" class="form-label">Message</label>
        <textarea
          v-model="form.message"
          class="form-control"
          id="message"
          placeholder="Your message"
          rows="5"
          required
        ></textarea>
        <div v-if="errors.message" class="text-danger">{{ errors.message }}</div>
      </div>
      <button type="submit" class="btn btn-primary">Submit</button>
    </form>
  </div>
</template>

<script>
import { reactive, ref } from 'vue';

export default {
  name: 'Contact',
  setup() {
    const form = reactive({
      name: '',
      email: '',
      message: '',
    });
    const errors = reactive({
      name: '',
      email: '',
      message: '',
    });
    const successMessage = ref('');

    const submitForm = () => {
      errors.name = form.name ? '' : 'Name is required';
      errors.email = form.email ? '' : 'Email is required';
      errors.message = form.message ? '' : 'Message is required';

      if (!errors.name && !errors.email && !errors.message) {
        successMessage.value = 'Thank you for contacting us!';
        form.name = '';
        form.email = '';
        form.message = '';
      }
    };

    return {
      form,
      errors,
      successMessage,
      submitForm,
    };
  },
};
</script>