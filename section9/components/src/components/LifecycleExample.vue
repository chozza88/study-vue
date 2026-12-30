<script>
export default{
  data(){
    return {
      id: "",
    };
  },
  created(){
    // 훅을 사용할 때, 여러 상황이 있다면 그중 가장 빠르게 데이터를 변경할 수 있는걸로 사용하도록 하면 된다. 
    console.log("Created");
    this.id = "sucoding";
  }
};
</script>

<template>
  <input type="text" v-model="id" />
</template>

<style></style>