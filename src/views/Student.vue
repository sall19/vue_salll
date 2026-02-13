<template>
  <div class="student-page">
  <div class="card-wrapper">
    <div class="card">Figma</div>
    <div class="card">Vue</div>
    <div class="card">Canva</div>
    <div class="card">Java Script</div>
    <div class="card">Github</div>
    <div class="card">Boostrap</div>
  </div>
</div>

</template>

<style>
.student-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card-wrapper {
  display: flex;
  flex-direction: row;
  gap: 30px;
  flex-wrap: wrap;
}

.card {
  width: 350px;
  height: 220px;
  background: white;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  font-weight: bold;
}

</style>