<script>
export default{
  data(){
    return {
      field: "",
      files: null
    };
  },
  methods: {
    printData(){
      console.log(this.files);
    },
    onChangeHandler(event){
      console.log(event);
      this.files = event.target.files[0];
    }
  },
};
</script>

<template>
  <input type="file" @change="onChangeHandler">
  <button @click="printData">업로드</button>
</template>