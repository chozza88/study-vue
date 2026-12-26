<script>
// 디렉티브(directive)
// Vue에서 DOM의 렌더링, 속성, 이벤트 등을
// 선언적으로 제어하기 위해 제공하는 특별한 속성
export default{
  data(){
    return{
      message: "Hello, Vue JS!",
      messageHtml: "<h1>Hello, Vue JS (with h1)</h1>",
    };
  },
};
</script>

<template>
  <div>{{ message }}</div>
  <!-- v-html -->
  <!-- 데이터에 포함된 HTML 문자열을 실제 HTML로 렌더링한다. -->
  <!-- 신뢰할 수 없는 데이터를 사용하면 XSS 공격에 취약할 수 있다. -->
  <div v-html="messageHtml"></div>
</template>