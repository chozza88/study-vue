<script>
export default{
  data(){
    return{
      field: ['banana','orange'],
    };
  },
  methods: {
    printData(){
      console.log(this.field);
    },
  },
};
</script>

<template>
  <input type="checkbox" v-model="field" value="banana">banana <br />
  <input type="checkbox" v-model="field" value="orange">orange <br />
  <button @click="printData">출력</button>
</template>

<style>

</style>