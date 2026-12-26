<script>
import Vbind from './components/directive/Vbind.vue';
import Vhtml from './components/directive/Vhtml.vue';
import Vtext from './components/directive/Vtext.vue';

export default {
  components: {
    Vhtml, 
    Vtext,
    Vbind,
  }
}
</script>

<template>
  <Vhtml v-if="false"/>
  <Vtext v-if="false"/>
  <Vbind />
</template>