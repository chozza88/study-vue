<script>
export default {
  data(){
    return {
      field: "female",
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
  <input type="radio" value="male" name="gender" v-model="field">male <br>
  <input type="radio" value="female" name="gender" v-model="field">female <br>
  <button @click="printData">출력</button>
</template>

<style>

</style>