<script>
// v-text
// 데이터를 HTML 요소의 텍스트 내용(textContent)으로 출력하는 디렉티브. 
// 요소의 기존 내용을 대체하며, HTML 문자열도 일반 텍스트로 처리한다.

export default {
  data() {
    return {
      message: "Vue JS!",
      messageHTML: "<h1>Vue JS!</h1>",
    };
  },
};
</script>

<template>
  <div>Hello, {{ message }}</div>
  <div v-html="message"></div>
  <div v-text="message"></div>
</template>