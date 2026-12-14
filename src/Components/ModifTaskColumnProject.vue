<script setup lang="ts">
import { Task } from '@/Class/Task';
import { ref } from 'vue';
import type { status } from '@/Class/Task';
const ptask = defineProps<{ task: Task }>();
const emit = defineEmits<{rm:[Task]}>();
const popoverRef = ref<HTMLDivElement>();   
const task = ref<{nom:string,desc:string,status:status}>({nom:ptask.task.nom,desc:ptask.task.desc,status:ptask.task.prio});
function modifTask()
{
    ptask.task.nom =  task.value.nom;
    ptask.task.desc = task.value.desc;
    ptask.task.prio = task.value.status;
    (popoverRef.value as any)?.hidePopover();
}
function supTask()
{
    emit('rm',ptask.task)
}
</script>

<template>
    <div class="modifArticle" ref="popoverRef">
        <form action="" @submit.prevent>
            <label for="nomM">
                Nom de la tache :
                <input id="nomM" type="text" v-model="task.nom">
            </label>
            <label for="descM">
                Description de la tache :
                <textarea name="" id="descM" v-model="task.desc"></textarea>
            </label>
            <label for="prioM">
                Prioprité de la tache :
                <select name="" id="prioM" v-model="task.status">
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                    <option value="none">None</option>
                </select>
            </label>
            <div>
                <button @click="modifTask">Modifier</button>
                <button @click="supTask">Supprimer</button>
            </div>
        </form>
    </div>
</template>

<style scoped>
.modifArticle {
    form {
        display: flex;
        flex-direction: column;
        gap: 10px;

        label {
            display: flex;
            flex-direction: column;
            gap: 2px;
        }
    }

    div {
        width: 100%;
        display: flex;
        justify-content: space-around;
    }
}
</style>
<style>
[popover]::backdrop 
{
  background: transparent;
  backdrop-filter: none;
}
</style>