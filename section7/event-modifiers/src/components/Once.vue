<script>
export default {
  methods: {
    onClickHandler(){
      console.log("click!");
    },
  },
};
</script>

<template>
  <button @click.once="onClickHandler">클릭</button>

</template>