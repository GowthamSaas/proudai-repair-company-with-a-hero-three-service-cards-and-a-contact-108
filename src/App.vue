<script setup>
import ContactForm from './components/ContactForm.vue'
const services = [
  { icon: '🔧', title: 'Plumbing', text: 'Leaky taps, blocked drains and water heater repairs handled quickly and cleanly.' },
  { icon: '⚡', title: 'Electrical', text: 'Safe, certified fixes for outlets, lighting, switches and faulty wiring.' },
  { icon: '🪚', title: 'Carpentry', text: 'Doors, cabinets, decks and trim repaired or built to last.' }
]
</script>

<template>
  <header class="header">
    <div class="wrap nav">
      <a href="#top" class="logo">Home<span>Repair</span> Co.</a>
      <nav aria-label="Main"><a href="#services">Services</a><a href="#contact" class="btn small">Get a quote</a></nav>
    </div>
  </header>
  <main id="top">
    <section class="hero">
      <div class="wrap">
        <p class="eyebrow">Licensed • Insured • Local</p>
        <h1>Home repairs done right, <span>the first time.</span></h1>
        <p class="lead">From a dripping tap to a sticking door, our skilled technicians fix it fast, at a fair price, with workmanship we guarantee.</p>
        <div class="actions"><a href="#contact" class="btn">Request a free quote</a><a href="#services" class="link">See our services →</a></div>
      </div>
    </section>
    <section id="services" class="services wrap">
      <h2>What we fix</h2>
      <div class="grid">
        <article v-for="s in services" :key="s.title" class="card">
          <div class="icon" aria-hidden="true">{{ s.icon }}</div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </article>
      </div>
    </section>
    <section id="contact" class="contact">
      <div class="wrap contact-grid">
        <div>
          <h2>Tell us what needs fixing</h2>
          <p>Send a few details and we will get back to you within one business day with a free estimate.</p>
          <p class="muted">Mon–Sat, 8am–6pm</p>
        </div>
        <ContactForm />
      </div>
    </section>
  </main>
  <footer class="footer"><div class="wrap">© {{ new Date().getFullYear() }} Home Repair Co. All rights reserved.</div></footer>
</template>
