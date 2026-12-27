<script>
// v-pre
// 해당 요소와 모든 하위 요소에 대한 Vue 템플릿 컴파일을 건너뛰는 디렉티브.
// 문자열 보간법이나 다른 Vue 디렉티브가 해석되지 않는다.

export default {
  data() {
    return {
      message: "Hello, Vue JS!",
    };
  },
};
</script>

<template>
  <div>{{ message }}</div>
  <div v-pre>
    <div> 
      <!-- 모든 하위 요소 컴파일 되지 않음. -->
      {{ message }}
    </div>
  </div>
</template>

<style></style>