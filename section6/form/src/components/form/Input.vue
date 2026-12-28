<script>
// 데이터 바인딩
// 스크립트 태그 영역에 정의한 데이터가 템플릿 태그 영역에
// 연결되어서 보여지는 것을 의미함.

// 단방향 데이터 바인딩
// 데이터의 전달이 한 방향으로만 전달되는 방식

// 양방향 데이터 바인딩
// 데이터의 전달이 양방향으로 전달되는 방식

// v-model과 IME
// IME를 사용하는 문자는 조합이 완료될 때까지
// v-model에 연결된 반응형 데이터가 갱신되지 않는다.

// 따라서 실제 DOM의 입력값과 반응형 데이터가
// 일시적으로 일치하지 않을 수 있다.

// 문자 조합 중에도 실시간 데이터 갱신이 필요한 경우,
// v-bind:value와 v-on:input을 사용하여 직접 구현할 수 있다.

export default {
  data() {
    return {
      id: "test",
      pw: "1234",
    };
  },
  methods: {
    login() {
      // Todo Login
      console.log(`id : ${this.id}`);
      console.log(`pw : ${this.pw}`);
    },
    onChangeHandlerId(event){
      console.log("event called:", event.target.value);
      this.id = event.target.value;
    },
    onChangeHandlerPassword(event){
      console.log("event called:", event.target.value);
      this.pw = event.target.value;
    }
  },
};
</script>

<template>
  <form>
    <input type="text" name="uid" v-model="id" />
    <div>{{ id }}</div>
    <input type="password" name="pw" @input="onChangeHandlerPassword" :value="pw"/>
    <button type="button" @click="login">로그인</button>
  </form>
</template>