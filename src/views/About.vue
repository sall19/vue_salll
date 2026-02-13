<template>
    
    <div class="about">
      <h1>Tentang Saya</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus natus itaque laudantium ipsam nobis, totam obcaecati nulla, fugit deleniti dolores magnam aperiam commodi animi nihil odit mollitia, veniam dicta. Harum eos voluptate, amet repudiandae minima quae saepe nisi voluptatem illo, eum tenetur ducimus reprehenderit eveniet fugit modi accusantium molestias sit eligendi aperiam temporibus repellat porro! Earum nam nihil corporis aspernatur magni. Consectetur odit quis nemo quidem ut laboriosam vitae, dicta quasi ab deleniti, aspernatur dolore ipsum consequatur unde commodi temporibus ipsa, atque harum tempora? Temporibus, facere! Repudiandae illum rerum animi? Possimus, aliquid modi ea, facilis assumenda minima fuga maiores, quis a maxime dolores incidunt. Illum alias iste, ullam, ut voluptates sapiente ipsam harum dolorem vitae molestias natus eius quisquam odit officia repudiandae dolore, beatae earum excepturi eos omnis quod possimus doloremque reprehenderit? At nemo, quasi sunt quam, nesciunt impedit consequatur suscipit sapiente ratione amet asperiores voluptatem reprehenderit iste eum quae?</p>
    </div>
  </template>
<script>
export default {
  name: "About",
};
</script>

<style>
body{
  background-image: url("/src/assets/bg.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  min-height: 100vh;
}
.about {
  padding: 5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
}

p {
  color: white;
  font-size: 16px;
  line-height: 1.6;
  text-align: justify;
  max-width: 900px;
}

h1 {
  font-weight: bold;
}
</style>
