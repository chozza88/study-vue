<script>
export default{
  data(){
    return{
      field: "init",
      // v-model을 활용하여 기본값을 설정할 수 있다.
      combo: "female",
    };
  },
  methods: {
    printData(){
      console.log(this.field);
      console.log(this.combo);
    },
  },
};
</script>

<template>
  <textarea v-model="field"></textarea>
  <select v-model="combo">
    <option value="male">male</option>
    <option value="female">female</option>
  </select>
  <button @click="printData">출력</button>
</template>
