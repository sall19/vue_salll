<template>
  <section class="home">
    <div class="judul">
      <h1>Welcome To My</h1>
      <h2>Portofolio Website</h2>
    </div>

    <section class="hero">
      <div class="hero-text">
        <h1>Faishal Thoriq Muhamad</h1>
         <h2>Frontend Developer</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda quidem earum in, ut repudiandae doloremque. Aspernatur praesentium nostrum omnis quam, pariatur debitis molestiae in, eos id, exercitationem repudiandae obcaecati nihil!s</p>
      </div>
      <div class="hero-img">
        <img src="/src/assets/logo.jpg" alt="">
      </div>
    </section>
  </section>
</template>

<style scoped>
.judul{
  min-height: calc(100vh - 70px);
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-weight: bold;
  color: white;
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
  color: white;
}

.hero-text h1 {
  font-size: 48px;
  font-weight: bold;
  color: white;
}

.hero-text h2 {
  font-size: 28px;
  margin: 10px 0;
  font-weight: 600;
  color: white;
}

.hero-text p {
  max-width: 500px;
  color: white;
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