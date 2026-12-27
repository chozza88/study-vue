<script>
// v-if
// 바인딩된 표현식의 Truthy, Falsy 여부에 따라 조건부 렌더링을 수행한다.
// 조건이 참이면 DOM 요소를 생성하고,
// 조건이 거짓이면 렌더링하지 않거나 기존 DOM 요소를 제거한다.
export default {
  data() {
    return {
      boolean: true,
      num: 10,
    };
  }, 
};
</script>

<template>
  <div class="box red-box" v-if="num % 2 === 1"></div>
  <div class="box blue-box"></div>
</template>

<style>
.box{
  width: 100px;
  height: 100px;
}
.red-box{
  background-color: red;
}
.blue-box{
  background-color: blue;
}
</style>