<script>
export default{
  props:{
    number:Number,
  },
  emits:["d"],
};
</script>

<template>
  <h1>{{ number }}</h1>
  <button @click="$emit('d', 1,2,3,4)">증가</button>
</template>

<style></style>