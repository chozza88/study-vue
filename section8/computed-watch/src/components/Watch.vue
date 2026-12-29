<script>
export default{
  data(){
    return {
      message: "",
      blockWords: ["hate", "바보"]
    };
  },
  watch:{
    message(newValue){
      const regex = new RegExp(this.blockWords.join("|"), 'i');
      if(regex.test(newValue)){
        alert("금칙어를 입력하였습니다.");
        this.message = this.message.replace(regex, "");
      }
    }
  },

}
</script>

<template>
  <input type="text" @input="message = $event.target.value" :value="message"/>
  {{ message }}
</template>

<style></style>