<script setup>
import { reactive, ref } from 'vue'
const form = reactive({ name: '', email: '', message: '' })
const error = ref('')
const sending = ref(false)
const sent = ref(false)
function submit() {
  error.value = ''
  if (!form.name.trim() || !form.message.trim()) return (error.value = 'Please fill in your name and message.')
  if (!/^\S+@\S+\.\S+$/.test(form.email)) return (error.value = 'Please enter a valid email address.')
  sending.value = true
  setTimeout(() => { sending.value = false; sent.value = true }, 500)
}
</script>

<template>
  <div v-if="sent" class="form thanks" role="status"><h3>Thank you, {{ form.name }}!</h3><p>We received your request and will be in touch soon.</p></div>
  <form v-else class="form" novalidate @submit.prevent="submit">
    <label>Name<input v-model="form.name" autocomplete="name"></label>
    <label>Email<input v-model="form.email" type="email" autocomplete="email"></label>
    <label>How can we help?<textarea v-model="form.message" rows="4"></textarea></label>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <button class="btn" :disabled="sending">{{ sending ? 'Sending…' : 'Send request' }}</button>
  </form>
</template>
