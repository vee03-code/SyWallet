<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const messages = ref([]);
const loading = ref(true);
const error = ref("");

const fetchMessages = async () => {
  loading.value = true;
  error.value = "";

  try {
    const res = await axios.get("http://localhost:5000/api/contact");
    messages.value = res.data.data;
  } catch (err) {
    error.value = "Failed to load messages";
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchMessages();
});
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Admin Messages</h1>

    <p v-if="loading">Loading messages...</p>
    <p v-if="error" class="text-red-500">{{ error }}</p>

    <div v-if="!loading && messages.length === 0">
      No messages found.
    </div>

    <div class="grid gap-4">
      <div
        v-for="msg in messages"
        :key="msg._id"
        class="border p-4 rounded shadow"
      >
        <h3 class="font-semibold">{{ msg.name }}</h3>
        <p class="text-sm text-gray-600">{{ msg.email }}</p>
        <p class="mt-2">{{ msg.message }}</p>

        <p class="text-xs text-gray-400 mt-2">
          {{ new Date(msg.createdAt).toLocaleString() }}
        </p>
      </div>
    </div>
  </div>
</template>