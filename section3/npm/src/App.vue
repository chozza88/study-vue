<script>
//SFC에서 사용되는 로직을 자바스크립트로 작성하는 영역
export default {
  data(){
    return {
      message: "Hello, Vue JS!",
    };
  },
};
</script>
<template>
  <h1>{{ message }}</h1> 
</template>
<style>
h1, p {
  color: green;
}
</style>