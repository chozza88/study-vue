<script>
import Vbind from './components/directive/Vbind.vue';
import Vfor from './components/directive/Vfor.vue';
import Vhtml from './components/directive/Vhtml.vue';
import Vif from './components/directive/Vif.vue';
import Vpre from './components/directive/Vpre.vue';
import Vshow from './components/directive/Vshow.vue';
import Vtext from './components/directive/Vtext.vue';

export default {
  components: {
    Vhtml, 
    Vtext,
    Vbind,
    Vpre,
    Vshow,
    Vif,
    Vfor,
  }
}
</script>

<template>
  <Vhtml v-if="false"/>
  <Vtext v-if="false"/>
  <Vbind v-if="false"/>
  <Vpre v-if="false"/>
  <Vshow v-if="false"/>
  <Vif v-if="false"/>
  <Vfor />
</template>