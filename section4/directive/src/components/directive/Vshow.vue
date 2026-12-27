<script>
// v-show
// 바인딩된 표현식의 Truthy, Falsy 여부에 따라 HTML 요소의 표시 여부를 제어한다.
// DOM 요소를 제거하지 않고 CSS display 속성을 통해 숨기거나 표시한다.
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
  <div v-show="boolean" class="box red-box"></div>
  <div class="box blue-box"></div>
</template>

<style>
.box {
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