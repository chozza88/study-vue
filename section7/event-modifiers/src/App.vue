<script>
import EventModifiers from './components/EventModifiers.vue';
import Once from './components/Once.vue';
import Passive from './components/Passive.vue';
import Self from './components/Self.vue';
export default{
  components:{
    EventModifiers,
    Self,
    Passive,
    Once,
  }
}
</script>


<template>
  <EventModifiers v-if="false"/>
  <Self v-if="false"/>
  <Passive v-if="false"/>
  <Once />
</template>

<style></style>