<script setup>
  import { useCounterStore } from './stores/CounterStore';
  import { storeToRefs } from 'pinia';
  import ComponentB from './components/ComponentB.vue';
  import ComponentC from './components/ComponentC.vue';
  

  const counterStore = useCounterStore()
  const {count, counterName, doubleCount} = storeToRefs(counterStore)
</script>

<template>
   <div class="container">
      <h3>{{ counterName }}</h3>
      <h4 style="margin-bottom: 5px;">Count - {{ count }}</h4>
      <h4 style="margin-bottom: 5px;">DoubleCount - {{ doubleCount }}</h4>
      <button @click="counterStore.increment">+</button>
      <button @click="counterStore.decrement">-</button>
      <hr style="margin-top: 5px;"/>
      <ComponentB />
      <hr style="margin-top: 5px;" />
      <ComponentC />
   </div>
</template>

<style scoped>
.container{
  max-width: 400px;
  margin: 0 auto;
}
button{
  display: inline-block;
  margin: 0 5px;
  padding: 0 10px;
  font-size: 25px;
}
</style>
