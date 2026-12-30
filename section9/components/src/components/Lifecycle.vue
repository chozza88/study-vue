<script>
export default{
  data(){
    return{
      num: 0,
    };
  },
  methods:{
    increasement(){
      this.num++;
    },
  },  
  beforeCreate(){
    console.log("before Create!");
  },
  created(){
    console.log("Created!");
  },
  beforeMount(){
    console.log('before Mount!');
  },
  mounted(){
    console.log("Mounted");
  },
  beforeUpdate() {
    console.log("Before Update");
  },
  updated(){
    console.log("Updated!");
  },
  beforeUnmount(){
    console.log('Before Unmount!');
  },
  unmounted(){
    console.log('UnMounted');
  }
};
</script>

<template>
  <h1>{{ num }}</h1>
  <button @click="increasement">증가</button>
</template>