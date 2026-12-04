<script setup lang="ts">
import { ref } from "vue";
const count = ref(0);
const name = ref("Thony");
const url = ref("https://google.com/");

function moreOne()
{
  count.value++;
}
</script>

<template>
  <h1 @click="moreOne">{{ name + " : "+ count}}</h1>
  <p>
    Visit <a :href="url" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
</template>

 