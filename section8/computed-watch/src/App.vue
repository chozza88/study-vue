<script>
import Computed from './components/Computed.vue';
import Nexttest from './components/Nexttest.vue';
import NexttestResult from './components/NexttestResult.vue';
import Question from './components/Question.vue';
import Test from './components/Test.vue';
import TestResult from './components/TestResult.vue';
import Watch from './components/Watch.vue';
import Watch2 from './components/Watch2.vue';
export default{
  components:{
    Computed,
    Test,
    TestResult,
    Nexttest,
    NexttestResult,
    Watch,
    Watch2,
    Question
  }
}
</script>

<template>
  <Computed v-if="false"/>
  <Test v-if="false"/>
  <TestResult v-if="false"/>
  <Nexttest v-if="false"/>
  <NexttestResult v-if="false"/>
  <Watch v-if="false"/>
  <Watch2 v-if="false"/>
  <Question />
</template>

<style>

</style>