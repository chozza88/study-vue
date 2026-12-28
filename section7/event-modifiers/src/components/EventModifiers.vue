<script>
// .prevent
// HTML 태그의 기본 이벤트를 취소

export default{
  methods: {
    onSubmitHandler(){
      console.log("함수만 실행됨");
    }
  }
}
</script>
<template>
  <a href="https://google.com" target="_blank" @click.prevent>구글</a>
  <form @submit.prevent="onSubmitHandler">
    <input type="text" name="id">
    <input type="password" name="password">
    <button>로그인</button>
  </form>
</template>