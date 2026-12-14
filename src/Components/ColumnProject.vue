<script setup lang="ts">
import { Project } from '@/Class/Project';
import { ref } from 'vue';
import ColumnProjectDialog from './ColumnProjectDialog.vue';
import { Task } from '@/Class/Task.ts';
import { Column } from '@/Class/Column.ts';
import { VueDraggable, type SortableEvent } from 'vue-draggable-plus';
import type { status } from '../Class/Task.ts';
import TaskColumProject from './TaskColumProject.vue';


const proj = defineProps<{projet:Project}>();
const opened = ref<boolean>(false)
const colActive = ref<Column>();

function openDial(_Col:Column)
{
    colActive.value = _Col;
    opened.value = true;
}
function recup(_Nom:string,_Desc:string,_Prio:status)
{
    opened.value = false
    const task = new Task(_Nom,_Desc,colActive.value!.id,_Prio,undefined,undefined);
    console.log(task);
    console.table(proj.projet.kanban[colActive.value!.id]!.tabTask);
    proj.projet.kanban[colActive.value!.id]!.tabTask.push(task);
}
function onDragChange(evt:SortableEvent,col:Column)
{
    if(evt.newIndex != undefined)
    {
        const task = col.tabTask[evt.newIndex];
        task!.columId = col.id;
    }
}
function supArt(col:Column,_Task:Task)
{
    const indexTask = col.tabTask.findIndex(t=>t.id === _Task.id);
    col.tabTask.splice(indexTask,1);
}
</script>

<template> 
<div v-for="col in projet.kanban" :key="col.id">
    <header class="header">
        <h3>{{ col.nom }}</h3>
        <button @click="openDial(col)">➕</button>
    </header>
    <div class="col">
        <VueDraggable class="dropCol" v-model="col.tabTask" item-key="id" group="Tasks" @add="(e)=>onDragChange(e,col)">
            <TaskColumProject v-for="task in col.tabTask" :key="task.id" :data-id="task.id" :task @rm="supArt(col,$event)"/>
        </VueDraggable>
    </div>
</div>
<ColumnProjectDialog :opened @send="recup"/>
</template>

<style  scoped>

    div
    {
      height: 100%;
      width: v-bind('90 / projet.kanban.length +"%"');
      .header
      {
        background-color: grey;
        height: 55px;
        display: flex;
        flex: 1;
        padding: 5px;
        justify-content: space-between;
        h3
        {
          text-align: center;
          padding: 1rem;
          margin: 0;
          width: 100%;

        }
      }
      .col
      {
          height: calc(100% - 70px);
          width: 100%;
        .dropCol
        {
            width: 100%;
            background-color: rgba(128, 128, 128, 0.37);
            padding: 1rem 0;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            padding: 1rem;
        }
    }
}
</style>