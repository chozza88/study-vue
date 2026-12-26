<script>
// v-bind
// HTML 요소의 속성이나 컴포넌트의 Props에 데이터를 동적으로 바인딩하는 디렉티브.
// 연결된 반응형 데이터가 변경되면 해당 속성의 값도 갱신된다.
// 축약 문법으로 콜론(:)을 사용할 수 있다.
export default{
  data() {
    return {
      google: "https://www.google.com",
      className: "color_red",
    };
  },
};
</script>

<template>
  <a :href="google" target="_blank" :class="className">링크</a>
</template>

<style>
.color_red{
  color: red;
}
</style>