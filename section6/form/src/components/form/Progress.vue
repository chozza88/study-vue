<script>
export default{
  data(){
    return {
      field: 80,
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
  <progress max="100" :value="field"></progress>
  <div>{{ field }}%</div>
  <button @click="printData">출력</button>
</template>

<style></style>