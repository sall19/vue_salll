<<template>
  <main class="page">
    <section class="judul">
      <h1>Welcome To My</h1>
      <h2>Portofolio Website</h2>
    </section>

    <section class="hero">
      <div class="hero-text">
        <h1>Faishal Thoriq Muhamad</h1>
        <h2>Frontend Developer</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </div>

      <div class="hero-img">
        <img src="/src/assets/logo.jpg" alt="foto" />
      </div>
    </section>
  </main>
</template>

  <style scoped>

  
.page {
  margin: 0;
  background-color: violet;
  width: 100%;
  height: 100%;
} 

.judul {
  min-height: calc(100vh - 70px);
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-weight: bold;
}


.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding:  10px;
  min-height: 100vh;
}

.hero-text {
  width: 50%;
}

.hero-text h1 {
  font-size: 48px;
  font-weight: bold;
}

.hero-text h2 {
  font-size: 28px;
  margin: 10px 0;
  font-weight: 600;
}

.hero-text p {
  max-width: 500px;
}

.hero-img {
  width: 50%;
  display: flex;
  justify-content: flex-end;
}

.hero-img img {
  width: 320px;
  height: 320px;
  border-radius: 100%;
}
</style>
