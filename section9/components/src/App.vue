<script>
import BaseBox from './components/BaseBox.vue';
import BlueBox from './components/BlueBox.vue';
import GreenBox from './components/GreenBox.vue';
import Lifecycle from './components/Lifecycle.vue';
import LifecycleExample from './components/LifecycleExample.vue';
import MyComponent from './components/MyComponent.vue';
import RedBox from './components/RedBox.vue';
import YourComponent from './components/YourComponent.vue';
export default{
  components:{
    Lifecycle,
    LifecycleExample,
    MyComponent,
    YourComponent,
    RedBox,
    BlueBox,
    GreenBox,
    BaseBox
    
  }
}
</script>

<template>
  <Lifecycle v-if="false"/>
  <LifecycleExample v-if="false"/>
  <MyComponent v-if="false"/>
  <YourComponent v-if="false"/>
  <div class="wrap">
    <!-- 색상하나 바꾸는데 코드를 다 바꿔야 한다. 이런 이유로 유지보수성과 재사용성을 같이 고려하여 데이터의 속성전달이 필요하다. -->
    <RedBox v-if="false"/>
    <BlueBox v-if="false"/>
    <GreenBox v-if="false"/>
    <!-- 컴포넌트는 값을 전달할 수 있다. -->
    <BaseBox size="25"/>
    <BaseBox bgcolor="blue" size="50"/>
    <BaseBox bgcolor="green" size="100"/>
  </div>
</template>

<style scoped>
.wrap{
  display: inline-flex;
  justify-content: center;
  padding: 1rem;
  border: 1px solid #ccc;
}
</style>