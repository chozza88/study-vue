<script>
// computed
// 반응형 데이터를 기반으로 파생된 값을 생성하는 계산 속성.
// 연산 결과를 캐싱하여 불필요한 반복 연산을 방지한다.
// 의존하는 반응형 데이터가 변경되면,
// 다음 참조 시 다시 연산하여 캐시를 갱신한다.

// created()
// Vue 컴포넌트의 생명주기 훅.
// 반응형 데이터와 메서드 등의 초기화가 완료된 후
// 자동으로 호출된다.
// 컴포넌트의 DOM에는 아직 접근할 수 없는 단계이다.
export default{
  data(){
    return {
      firstName: "MinSu",
      lastName: "Kim",
    };
  },
  computed: {
    fullName:{
      get(){
        return `${this.lastName} ${this.firstName}`;
      },
      set(newValue){
        const[last, first] = newValue.split(" ");
        this.lastName = last;
        this.firstName = first;
      },
    }
  },
  methods:{
    changeName(){
      this.fullName = "Kim ChulSu";
    }
  }
};
</script>

<template>
  {{ fullName }}
  <button @click="changeName">이름변경</button>
</template>

<style></style>