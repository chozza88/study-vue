<script>
export default{
  props: {
    message: String,
  },
  emits:["onUpdate"],
};
</script>

<template>
  <input 
    type="text" 
    :value="message" 
    @input="$emit('onUpdate',$event.target.value)" 
  />
</template>