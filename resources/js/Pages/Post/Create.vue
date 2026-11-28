<template>
  <div class="cafe-admin-page">
    <!-- Navbar Senada dengan Landing Page -->
    <nav class="navbar">
      <div class="container nav-container">
        <div class="logo">
          <span class="logo-icon">☕</span>
          <span class="logo-text">Matcha & Latte <span class="badge">Admin Panel</span></span>
        </div>
        <div class="nav-links">
          <Link href="/" class="nav-link">Home Landing</Link>
          <Link href="/posts" class="nav-link active">Kelola Menu</Link>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="container py-5">
      <!-- Header Section -->
      <div class="page-header">
        <div>
          <h2>Tambah Menu Minuman Baru</h2>
          <p class="text-muted">Masukkan informasi menu Matcha atau Coffee Latte ke dalam sistem.</p>
        </div>
        <Link href="/posts" class="btn btn-secondary">
          &larr; Kembali ke Daftar Menu
        </Link>
      </div>

      <!-- Form Card -->
      <div class="form-card">
        <form @submit.prevent="submit">
          <!-- Input Nama Menu -->
          <div class="form-group">
            <label for="title" class="form-label">NAMA MENU MINUMAN</label>
            <input
              type="text"
              id="title"
              v-model="form.title"
              class="form-control"
              :class="{ 'is-invalid': errors.title }"
              placeholder="Contoh: Iced Matcha Latte / Caramel Macchiato"
            />
            <div v-if="errors.title" class="invalid-feedback">
              {{ errors.title }}
            </div>
          </div>

          <!-- Input Deskripsi & Harga -->
          <div class="form-group">
            <label for="content" class="form-label">DESKRIPSI & HARGA</label>
            <textarea
              id="content"
              v-model="form.content"
              rows="4"
              class="form-control"
              :class="{ 'is-invalid': errors.content }"
              placeholder="Contoh: Ceremonial grade matcha dengan fresh milk dan sedikit gula aren - Rp 28.000"
            ></textarea>
            <div v-if="errors.content" class="invalid-feedback">
              {{ errors.content }}
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="form-actions">
            <button type="submit" class="btn btn-primary" :disabled="form.processing">
              Simpan Menu
            </button>
            <button type="button" @click="resetForm" class="btn btn-reset">
              Reset
            </button>
          </div>
        </form>
      </div>
    </main>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { Link, router } from '@inertiajs/vue3'

defineProps({
  errors: Object
})

const form = reactive({
  title: '',
  content: '',
  processing: false
})

const submit = () => {
  form.processing = true
  router.post('/posts', form, {
    onFinish: () => {
      form.processing = false
    }
  })
}

const resetForm = () => {
  form.title = ''
  form.content = ''
}
</script>

<style scoped>
/* Base Styles */
.cafe-admin-page {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: #2c221e;
  background-color: #fcfbfa;
  min-height: 100vh;
}
.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1.5rem;
}
.py-5 {
  padding-top: 2.5rem;
  padding-bottom: 2.5rem;
}
.text-muted {
  color: #6b635b;
  font-size: 0.95rem;
}

/* Navbar */
.navbar {
  background: #ffffff;
  padding: 1.2rem 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
  border-bottom: 1px solid #eeebe6;
}
.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.2rem;
  font-weight: 800;
  color: #3b5323;
}
.badge {
  font-size: 0.75rem;
  color: #8b5a2b;
  font-weight: 500;
  background: #f7f5f0;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
}
.nav-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}
.nav-link {
  text-decoration: none;
  color: #6b635b;
  font-weight: 500;
  transition: color 0.2s;
}
.nav-link:hover, .nav-link.active {
  color: #3b5323;
  font-weight: 600;
}

/* Page Header */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}
.page-header h2 {
  font-size: 1.8rem;
  color: #1f1917;
  margin-bottom: 0.2rem;
}

/* Card Form Design */
.form-card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
  border: 1px solid #eeebe6;
  padding: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}
.form-label {
  display: block;
  font-size: 0.85rem;
  font-weight: 700;
  color: #5c4033;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
}
.form-control {
  width: 100%;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  border: 1px solid #dcd7ce;
  background-color: #fcfbfa;
  font-size: 0.95rem;
  color: #2c221e;
  transition: all 0.2s ease;
  box-sizing: border-box;
}
.form-control:focus {
  outline: none;
  border-color: #3b5323;
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(59, 83, 35, 0.1);
}
.form-control.is-invalid {
  border-color: #dc2626;
}
.invalid-feedback {
  color: #dc2626;
  font-size: 0.85rem;
  margin-top: 0.4rem;
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 0.65rem 1.4rem;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
  font-size: 0.95rem;
}
.btn-primary {
  background-color: #3b5323;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(59, 83, 35, 0.2);
}
.btn-primary:hover {
  background-color: #2c3e1a;
}
.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btn-secondary {
  background-color: #f0ece1;
  color: #5c4033;
}
.btn-secondary:hover {
  background-color: #e5dfd1;
}
.btn-reset {
  background-color: #f59e0b;
  color: #ffffff;
}
.btn-reset:hover {
  background-color: #d97706;
}
.form-actions {
  display: flex;
  gap: 0.8rem;
  margin-top: 2rem;
}
</style>