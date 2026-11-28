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
          <Link
            :href="route('logout')"
            method="post"
            as="button"
            class="nav-link logout-link"
          >
            Logout
          </Link>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="container py-5">
      <!-- Flash Message / Pemberitahuan Berhasil -->
      <div v-if="$page.props.flash &&$page.props.flash.message" class="alert-success">
        {{ $page.props.flash.message }}
      </div>

      <!-- Header Section Table -->
      <div class="page-header">
        <div>
          <h2>Daftar Menu & Postingan</h2>
          <p class="text-muted">Kelola daftar menu Matcha dan Coffee Latte Anda di sini.</p>
        </div>
        <Link href="/posts/create" class="btn btn-primary">
          + Tambah Menu Baru
        </Link>
      </div>

      <!-- Table Card -->
      <div class="table-card">
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>TITLE / MENU</th>
                <th>CONTENT / DESKRIPSI</th>
                <th class="text-center">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="post in posts" :key="post.id">
                <td class="font-weight-bold">{{ post.title }}</td>
                <td>{{ post.content }}</td>
                <td class="text-center action-buttons">
                  <Link :href="`/posts/${post.id}/edit`" class="btn-sm btn-edit">Edit</Link>
                  <button @click="destroy(post.id)" class="btn-sm btn-delete">Hapus</button>
                </td>
              </tr>
              <tr v-if="posts.length === 0">
                <td colspan="3" class="text-center py-4 text-muted">Belum ada data menu tersedia.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { Link, router } from '@inertiajs/vue3'
import { route } from '@/ziggy'

// Menerima props 'posts' dari PostController
defineProps({
  posts: Array
})

// Fungsi hapus data
const destroy = (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus menu ini?')) {
    router.delete(`/posts/${id}`)
  }
}
</script>

<style scoped>
/* Base Styles */
.cafe-admin-page {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: #1f2937;
  background-color: #f3f4f6;
  min-height: 100vh;
}
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1.5rem;
}
.py-5 {
  padding-top: 2.5rem;
  padding-bottom: 2.5rem;
}
.text-center {
  text-align: center;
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
  border-bottom: 1px solid #e5e7eb;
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
  color: #2563eb;
}
.badge {
  font-size: 0.75rem;
  color: #2563eb;
  font-weight: 500;
  background: #eff6ff;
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
  color: #2563eb;
  font-weight: 600;
}
.logout-link {
  border: 0;
  background: transparent;
  cursor: pointer;
  font: inherit;
}
.logout-link:hover {
  color: #dc2626;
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
  color: #111827;
  margin-bottom: 0.2rem;
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
  font-size: 0.95rem;
}
.btn-primary {
  background-color: #2563eb;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
}
.btn-primary:hover {
  background-color: #1d4ed8;
}

/* Alert Success */
.alert-success {
  background-color: #eff6ff;
  color: #1d4ed8;
  padding: 1rem 1.2rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  border: 1px solid #bfdbfe;
  font-weight: 500;
}

/* Table Card Design */
.table-card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
  border: 1px solid #e5e7eb;
  overflow: hidden;
}
.custom-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}
.custom-table th {
  background-color: #eff6ff;
  color: #1e40af;
  font-weight: 700;
  padding: 1rem 1.5rem;
  font-size: 0.85rem;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #e5e7eb;
}
.custom-table td {
  padding: 1.2rem 1.5rem;
  border-bottom: 1px solid #f3f4f6;
  color: #374151;
  font-size: 0.95rem;
}
.custom-table tr:last-child td {
  border-bottom: none;
}
.font-weight-bold {
  font-weight: 600;
  color: #111827;
}

/* Action Buttons inside Table */
.action-buttons {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}
.btn-sm {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: none;
}
.btn-edit {
  background-color: #dbeafe;
  color: #1d4ed8;
}
.btn-edit:hover {
  background-color: #bfdbfe;
}
.btn-delete {
  background-color: #fdf2f2;
  color: #991b1b;
}
.btn-delete:hover {
  background-color: #fae8e8;
}
</style>