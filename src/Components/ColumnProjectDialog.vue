<script setup lang="ts">
import { ref, watch } from 'vue';

    const props = defineProps<{opened:boolean}>();
    const dial = ref<HTMLDialogElement>();
    const emit = defineEmits<{send:[string,string]}>();

    const task=ref<{nom:string,desc:string}>({nom:"",desc:""});
    watch(()=>props.opened,()=>{
        if(props.opened)
        {
            dial.value?.showModal();
        }else
        {
            dial.value?.close();
        }  
    })
    function test()
    {
        emit('send',task.value.nom,task.value.desc);
    }
</script>

<template>
    <dialog ref="dial">
        <div>
            <span>New Task</span>
            <form action="" @submit.prevent>
                <input type="text" placeholder="Task name" v-model="task.nom">
                <textarea name="" id="" placeholder="description" v-model="task.desc"></textarea>
                <button @click="test">Create</button>
            </form>
        </div>
    </dialog>
</template>
<style scoped>
    div
    {
        display: flex;
        flex-direction: column;
        gap: 10px;
        span
        {
            width: 100%;
            text-align: center;
        }
        form
        {
            display: flex;
            gap: 10px;
            flex-direction: column;
        }
    }
</style>