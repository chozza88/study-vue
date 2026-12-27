<script>
// v-on 
// HTML 요소에서 발생하는 DOM 이벤트에 이벤트 핸들러를 연결하는 디렉티브.
// 지정된 이벤트가 발생하면 연결된 메서드 또는 표현식을 실행한다.
// 기본 문법: v-on:이벤트명
// 축약 문법: @이벤트명

// 이벤트 객체
// 이벤트 발생 시 브라우저가 제공하는 객체로,
// 이벤트의 종류, 발생 대상, 좌표 등의 정보를 포함한다.

// 반응성
// 반응형 데이터의 변경을 감지하고,
// 해당 데이터에 의존하는 화면을 자동으로 갱신하는 특성

// 인라인 핸들러 : 템플릿에서 실행할 표현식이나 함수 호출을 직접 작성
// 메서드 핸들러 : 컴포넌트에 정의된 메서드를 이벤트 핸들러로 지정

// v-once
// template 태그 영역에 작성한 구성 요소를 
// 한 번만 렌더링하고 향후 업데이트를 건너뛰게 하는 역할
// 초기에 렌더링 된 데이터만 중요하고,
// 렌더링 이후에는 데이터가 변경되어도 화면을 업데이트 할 필요가 없을 때!

// v-memo
// 지정한 의존성 배열의 값이 이전 렌더링과 동일하면
// 해당 요소 및 하위 영역의 렌더링 결과를 재사용하는 최적화 디렉티브
export default {
  data() {
    return {
      count: 0,
    };
  },
  methods:{
    increment(event){
      this.count++;
      this.consoleTest(event);
    },
    decrement(event){
      this.count--;
      this.consoleTest(event);
    },
    consoleTest(event){
      console.log(event);
    }
  },
};
</script>

<template>
  <div class="layer">
    <h1>{{ count }}</h1>
    <div class="button-box">
      <button @click="increment($event)" class="box">증가 버튼</button>
      <button @click="($event) => decrement($event)" class="box">감소 버튼</button>
    </div>
  </div>
</template>

<style>
.layer{
  width: 500px;
  margin: auto;
  display: flex;
  justify-content: space-around;
  border: 1px solid #9c9292;
  border-radius: 8px;
}
.button-box{
  display: flex;
  align-items: center;
  gap: 10px;
}
.box{
  width: 50px;
  height: 50px;
  border: 1px solid #a59898;
  border-radius: 8px;
}
.box:hover{
  background-color: #b4dae2;
}
</style>