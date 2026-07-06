<template> <div>
    <header-component />
    <section class="bg-neutral shadow sm:rounded-lg" id="about">
        <div class="px-4 py-5 sm:p-6">
            <h2 class="text-3xl my-5 text-center text-red-800">ABOUT</h2>
            <p>
                SyWallet is an expense tracker app that helps you keep track of your expenses. It is a simple and easy to use
                app that helps you manage your expenses and keep track of your spending. You can add, edit and delete
                expenses, view your expenses by category, and view your expenses by month.
            </p>
            <p class="mt-4">
                The app is built using Vue.js, Tailwind CSS, and Express. It is a single page application that uses
                Express back-end for authentication and MongoDB for data storage. The app is responsive and works on desktop,
                tablet, and mobile devices.
            </p>
        </div>

        <swiper class="px-3 py-4" :modules="modules" :pagination="{ clickable: true }">
            <swiper-slide>
                <img src="../assets/home.jpg"
                    class="mx-auto h-160 w-288" alt="">
            </swiper-slide>
            <swiper-slide>
                <img src="../assets/home2.jpeg"
                    class="mx-auto h-160 w-388" alt="">
            </swiper-slide>

        </swiper>
    </section>

    <section class="bg-white shadow sm:rounded-lg" id="contact">
        <div class="px-4 py-5 sm:p-6">
            <h2 class="text-3xl my-5 text-center text-red-800">CONTACT</h2>
            <div class="grid grid-cols-2 gap-4 mt-3">
                <div>
                    <h3 class="text-lg leading-6 font-medium text-gray-900">Feel free to reach out to us!</h3>
                    <p class="mt-2 max-w-xl text-sm text-gray-500">
                        If you have any questions or feedback, please feel free to reach out to us. We would love to hear
                        from you!
                    </p>
                </div>
<form @submit.prevent="submitContact" class="space-y-6 p-4 border border-gray-200 rounded-lg">                    <div>
                        <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
                        <div class="mt-1">
                            <input v-model="name" type="text" id="name" 
                                class="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2" required>
                        </div>
                    </div>
                    <div>
                        <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
                        <div class="mt-1">
                            <input v-model="email" type="email" name="email" id="email"
                                class="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2" required>
                        </div>
                    </div>
                    <div>
                        <label for="message" class="block text-sm font-medium text-gray-700">Message</label>
                        <div class="mt-1">
                            <textarea v-model="message" id="message" name="message" rows="4"
                                class="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2"
                                required></textarea>
                        </div>
                    </div>
                    <div>
                        <div
    v-if="successMessage"
    class="bg-green-100 text-green-700 p-3 rounded"
>
    {{ successMessage }}
</div>
<div
    v-if="errorMessage"
    class="bg-red-100 text-red-700 p-3 rounded"
>
    {{ errorMessage }}
</div>
                        <button type="submit" :disabled="loading"  class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 disabled:bg-gray-400"                   
                        > {{ loading ? "Sending..." : "Send" }}   
                    </button>
                    </div>
                </form>
            </div>

        </div>
    </section>
    </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination } from "swiper";

import "swiper/css";
import "swiper/css/pagination";

// swiper modules
const modules = [Pagination];

// form state
const name = ref("");
const email = ref("");
const message = ref("");

// ui state
const loading = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

// submit function
const submitContact = async () => {
  loading.value = true;
  successMessage.value = "";
  errorMessage.value = "";

  try {
    const res = await axios.post("http://localhost:5000/api/contact", {
      name: name.value,
      email: email.value,
      message: message.value,
    });

    successMessage.value = res.data.message;

    // clear form
    name.value = "";
    email.value = "";
    message.value = "";
  } catch (err) {
    errorMessage.value =
      err.response?.data?.message || "Failed to send message";
  } finally {
    loading.value = false;
  }
};
</script>