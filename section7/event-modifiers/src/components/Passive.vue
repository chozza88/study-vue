<script>
// .passive
// 스크롤 이벤트 성능을 향상하기 위한 목적으로 사용.
// .passive 수식어의 preventDefault() 같은 기본 동작을 취소하게 하는것을
// 무시하는 것과 스크롤 성능을 향상시키는 것에는 어떠한 연관성이 있는걸까?
export default{
  methods: {
    handleScrollPassive(event){
      // event.preventDefault();
      console.log("wheel");
    },
  },
};
</script>

<template>
  <div class="parent" @wheel.passive="handleScrollPassive">
    <div class="child">wheel</div>
  </div>
</template>

<style>
.parent{
  height: 200px;
  overflow-y: scroll;
  border: 3px solid red;
}
.child{
  height: 2000px;
}
</style>