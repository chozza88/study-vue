<script>
export default{
  data(){
    return {
      count: 0,
      arrData: ["banana", "apple"],
      objData: {
        name: "sucoding",
        gender: "male",
      },
    };
  },
  watch:{
    arrData: {
      handler(newValue){
        console.log(newValue);
      },
      deep: true,
      immediate: true
    },
    objData: {
      handler(newValue) {
        console.log(newValue);
      },
      deep: true
    },
    count: {
      handler(newValue){
        console.log(newValue);
        if(document.querySelector("p"))
          document.querySelector("p").style.color = "red";
      },
      flush: "post"
    },
  },
};
</script>

<template>
  <h1>{{ arrData }}</h1>
  <button @click="arrData.push('orange')">배열 데이터 추가</button>
  <h1>{{ objData }}</h1>
  <button @click="objData.age = 30">객체 데이터 주가</button>
  <h1>{{ count }}</h1>
  <p v-if="count >= 5">count 5보다 크거나 같습니다.</p>
  <button @click="count++">count 증가</button>
</template>

<style></style>