<script>
// props를 통해 부모 컴포넌트에서 색상 데이터를 전달받는다.
// 공통 구조와 변경 가능한 데이터를 분리하여
// 유지보수성과 재사용성을 높인다.
export default {
  props: {
    bgcolor: {
      type: String,
      default(){
        return "orange";
      },
      validator: value =>["red", "blue", "green", "orange"].includes(value),
    },
    size: {
      type: String,
    },
  },
  mounted(){
    console.log(this.bgcolor);
  }
};
</script>

<template>
  <div class="box" :style="{backgroundColor:bgcolor, width:size + 'px', height:size + 'px' }"></div>
</template>

<style scoped>
.box{
  width: 100px;
  height: 100px;
  margin: 0 5px;
  /* 유지보수성이 좋다는 걸 보여주는 예시 */
  border-radius: 50%;
}
</style>