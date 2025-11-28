<script setup>
import { useCounterStore } from '@/stores/CounterStore';
import { storeToRefs } from 'pinia';

  const counterStore = useCounterStore()
  const {count, doubleCount} = storeToRefs(counterStore)
</script>

<template>
   <div class="container">
      <h3>Component B</h3>
      <h4 style="margin-bottom: 5px;">Count - {{ count }}</h4>
      <h4 style="margin-bottom: 5px;">DoubleCount - {{ doubleCount }}</h4>
      <button @click="counterStore.increment">+</button>
      <button @click="counterStore.decrement">-</button>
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
