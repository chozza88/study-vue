<script>
import BaseInput from './components/BaseInput.vue';
import ChildCount from './components/ChildCount.vue';

export default{
  data(){
    return {
      number: 0,
      message: "",
    };
  },
  components:{
    ChildCount,
    BaseInput,
  },
};
</script>

<template>
  <ChildCount :number="number" @d="(num1, num2, num3, num4)=>{console.log(num1, num2, num3, num4); number++}" v-if="false"/>
  <BaseInput :message="message" @onUpdate="(value) => (message = value)"/>  
  {{ message }}
</template>

<style></style>