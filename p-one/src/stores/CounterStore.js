// import { defineStore } from "pinia";

//option store

// export const useCounterStore = defineStore("CounterStore", {
//     state:() => {
//         return {
//             count: 0,
//             counterName: 'Pinia Counter'
//         }
//     },
//     getters: {
//         doubleCount:(state) => state.count*2
//     },
//     actions: {
//         increment(){
//             this.count++
//         },
//         decrement(){
//             if(this.count > 0){
//                 this.count--
//             }
//         }
//     }
// })





// setup store 

import { defineStore } from "pinia"
import { ref, computed } from "vue"

export const useCounterStore = defineStore("counterStore", () => {

    //state
    const count = ref(0)
    const counterName = ref("Pinia Counter")

    //getter
    const doubleCount = computed(() => count.value*2)

    //actions
    function increment(){
        count.value++
    }

    function decrement(){
        if(count.value >0){
            count.value--
        }
    }
    return {count, doubleCount, counterName, increment, decrement}
})