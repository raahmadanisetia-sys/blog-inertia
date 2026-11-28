<template>
  <div class="cafe-landing">
    <!-- Navbar -->
    <nav class="navbar">
      <div class="container nav-container">
        <div class="logo">
          <span class="logo-icon">☕</span>
          <span class="logo-text">Matcha & Latte <span class="badge">Bar</span></span>
        </div>
        <div class="nav-actions">
          <a href="#menu-unggulan" class="btn btn-outline">Menu Kami</a>
          <!-- Mengarahkan ke Halaman Login -->
          <Link href="/login" class="btn btn-primary">Pesan Sekarang</Link>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <header class="hero">
      <div class="container hero-container">
        <div class="hero-content">
          <span class="tag">🌿 Premium Blend & Authentic Taste</span>
          <h1 class="hero-title">
            Temukan Ketenangan dalam <br />
            <span class="highlight-matcha">Matcha</span> & <span class="highlight-latte">Coffee Latte</span>
          </h1>
          <p class="hero-desc">
            Nikmati perpaduan rasa pahit manis matcha ceremonial grade dan kelembutan espresso berpadu susu segar yang diracik khusus untuk harimu.
          </p>
          <div class="hero-buttons">
            <!-- TOMBOL UTAMA MENGARAHKAN KE HALAMAN LOGIN -->
            <Link href="/login" class="btn btn-primary btn-lg">
              Jelajahi Menu Minuman ➔
            </Link>
            <a href="#menu-unggulan" class="btn btn-secondary btn-lg">Favorit Kami</a>
          </div>
        </div>
        
        <div class="hero-image-cards">
          <div class="drink-card matcha-card">
            <div class="drink-emoji">🍵</div>
            <div class="drink-info">
              <h4>Iced Matcha Latte</h4>
              <p>Ceremonial Grade • Rp 28.000</p>
            </div>
          </div>
          <div class="drink-card latte-card">
            <div class="drink-emoji">☕</div>
            <div class="drink-info">
              <h4>Caramel Coffee Latte</h4>
              <p>Arabica Blend • Rp 25.000</p>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Menu Unggulan Section -->
    <section id="menu-unggulan" class="features">
      <div class="container">
        <div class="section-header">
          <h2>Dua Karakter Rasa, Satu Kepuasan</h2>
          <p>Pilih mood-mu hari ini: kesegaran teh hijau Jepang atau kehangatan aromatik kopi pilihan.</p>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="icon">🌿</div>
            <h3>Uji Rasa Matcha Asli</h3>
            <p>Diimpor langsung dari perkebunan teh terbaik di Jepang, menghasilkan warna hijau alami dan rasa creamy yang pas.</p>
          </div>
          <div class="feature-card">
            <div class="icon">☕</div>
            <h3>Coffee Latte Sempurna</h3>
            <p>Biji kopi pilihan berstandar tinggi yang disangrai pas, menghasilkan espresso dengan *crema* tebal dan lembut.</p>
          </div>
          <div class="feature-card">
            <div class="icon">✨</div>
            <h3>Freshly Brewed Daily</h3>
            <p>Setiap cangkir diracik langsung oleh barista profesional untuk menjaga kualitas rasa terbaik di setiap tegukan.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <div class="container text-center">
        <h2>Sudah Menentukan Pilihan Minuman Hari Ini?</h2>
        <p>Silakan login terlebih dahulu untuk mengakses seluruh katalog menu kami!</p>
        <!-- Mengarahkan ke Halaman Login -->
        <Link href="/login" class="btn btn-light btn-lg">
          Buka Katalog Menu
        </Link>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container text-center">
        <p>&copy; {{ new Date().getFullYear() }} Matcha & Coffee Latte Bar. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { Link } from '@inertiajs/vue3'
</script>

<style scoped>
/* Base Styles */
.cafe-landing {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: #2c221e;
  background-color: #fcfbfa;
  min-height: 100vh;
}
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1.5rem;
}
.text-center {
  text-align: center;
}

/* Navbar */
.navbar {
  background: #ffffff;
  padding: 1.2rem 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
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
  font-size: 1.3rem;
  font-weight: 800;
  color: #3b5323;
}
.badge {
  font-size: 0.8rem;
  color: #8b5a2b;
  font-weight: 500;
}
.nav-actions {
  display: flex;
  gap: 0.8rem;
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 0.6rem 1.4rem;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
}
.btn-primary {
  background-color: #3b5323;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(59, 83, 35, 0.3);
}
.btn-primary:hover {
  background-color: #2c3e1a;
}
.btn-outline {
  border: 2px solid #3b5323;
  color: #3b5323;
  background: transparent;
}
.btn-outline:hover {
  background-color: #f4f7f0;
}
.btn-secondary {
  background-color: #f0ece1;
  color: #5c4033;
}
.btn-secondary:hover {
  background-color: #e5dfd1;
}
.btn-light {
  background-color: #ffffff;
  color: #3b5323;
  font-weight: 700;
}
.btn-lg {
  padding: 0.8rem 2rem;
  font-size: 1rem;
}

/* Hero Section */
.hero {
  padding: 4rem 0;
}
.hero-container {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3rem;
  align-items: center;
}
.tag {
  background-color: #eaf0e6;
  color: #3b5323;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}
.hero-title {
  font-size: 2.6rem;
  font-weight: 800;
  color: #1f1917;
  line-height: 1.25;
  margin: 1rem 0;
}
.highlight-matcha {
  color: #4c6d30;
}
.highlight-latte {
  color: #a0522d;
}
.hero-desc {
  color: #6b635b;
  font-size: 1.1rem;
  margin-bottom: 2rem;
  line-height: 1.6;
}
.hero-buttons {
  display: flex;
  gap: 1rem;
}

/* Hero Image Cards */
.hero-image-cards {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}
.drink-card {
  background: #ffffff;
  padding: 1.2rem 1.5rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 1.2rem;
  border: 1px solid #eeebe6;
  transition: transform 0.2s;
}
.drink-card:hover {
  transform: translateY(-3px);
}
.matcha-card {
  border-left: 6px solid #4c6d30;
}
.latte-card {
  border-left: 6px solid #a0522d;
}
.drink-emoji {
  font-size: 2.5rem;
  background: #f7f5f0;
  padding: 0.8rem;
  border-radius: 16px;
}
.drink-info h4 {
  font-size: 1.15rem;
  color: #1f1917;
  margin-bottom: 0.2rem;
}
.drink-info p {
  color: #8b5a2b;
  font-weight: 600;
  font-size: 0.9rem;
}

/* Features */
.features {
  padding: 5rem 0;
  background: #ffffff;
}
.section-header {
  text-align: center;
  margin-bottom: 3rem;
}
.section-header h2 {
  font-size: 2rem;
  color: #1f1917;
}
.section-header p {
  color: #6b635b;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}
.feature-card {
  background: #fcfbfa;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  border: 1px solid #eeebe6;
}
.feature-card .icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
.feature-card h3 {
  font-size: 1.2rem;
  color: #1f1917;
  margin-bottom: 0.5rem;
}
.feature-card p {
  color: #6b635b;
  font-size: 0.95rem;
  line-height: 1.5;
}

/* CTA */
.cta {
  background: linear-gradient(135deg, #3b5323, #233314);
  color: #ffffff;
  padding: 4rem 0;
  border-radius: 30px;
  margin: 3rem auto;
  max-width: 1050px;
}
.cta h2 {
  font-size: 2.1rem;
  margin-bottom: 0.5rem;
}
.cta p {
  color: #d2e0cb;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

/* Footer */
.footer {
  padding: 2rem 0;
  color: #8c837b;
  font-size: 0.9rem;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .hero-buttons {
    justify-content: center;
  }
}
</style>