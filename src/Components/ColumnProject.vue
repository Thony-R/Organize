<script setup lang="ts">
import { Project } from '@/Class/Project';
import { ref } from 'vue';
import ColumnProjectDialog from './ColumnProjectDialog.vue';
import { Task } from '@/Class/Task.ts';
import { Column } from '@/Class/Column.ts';
import { VueDraggable } from 'vue-draggable-plus';

const proj = defineProps<{projet:Project}>();
const opened = ref<boolean>(false)
const colActive = ref<Column>();

function openDial(_Col:Column)
{
    colActive.value = _Col;
    opened.value = true;
}
function recup(_Nom:string,_Desc:string)
{
    opened.value = false
    const task = new Task(_Nom,_Desc,colActive.value!.id);
    console.log(task);
    console.table(proj.projet.kanban[colActive.value!.id]!.tabTask);
    proj.projet.kanban[colActive.value!.id]!.tabTask.push(task);
}

</script>

<template> 
<div v-for="col in projet.kanban" :key="col.id">
    <header>
        <h3>{{ col.nom }}</h3>
        <button @click="openDial(col)">➕</button>
    </header>
    <div class="col">
        <VueDraggable class="dropCol" v-model="col.tabTask" item-key="id" group="dskjflk">
            <article v-for="task in col.tabTask" :key="task.id" @dblclick="task.rm(col.tabTask)">
                <h4>{{ task.nom }}</h4>
                <p>{{ task.desc }}</p>
            </article>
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
      /* flex:1; */
      header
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
        .dropCol{
            width: 100%;
            background-color: rgba(128, 128, 128, 0.37);
            padding: 1rem 0;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            padding: 1rem;
            article{
                user-select: none;
                border-radius: 10px;
                padding: 1rem;
                width: 100%;
                height: 90px;
                background-color: var(--bg-main-color);
                h4
                {
                    margin: 0;
                    text-align: center;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                p
                {
                    padding: 10px;
                    margin: 0;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
        }
        }
      }
    }

</style>