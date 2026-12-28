<script>
export default{
  methods: {
    parent(){
      console.log("parent");
    },
    child(){
      console.log("child");
    },
  }, 
};
</script>

<template>
  <!-- 부모: 빨간색 / 자식: 파란색 -->
  <div class="parent" @click.self="parent">
    <div class="child" @click="child"></div>
  </div>
</template>

<style scoped>
.parent{
  padding: 20px;
  background-color: red;
}
.child{
  padding: 20px;
  background-color: blue;
}
</style>