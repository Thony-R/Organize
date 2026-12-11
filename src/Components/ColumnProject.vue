<script setup lang="ts">
import { Project } from '@/Class/Project';
import { ref } from 'vue';
import ColumnProjectDialog from './ColumnProjectDialog.vue';
import { Task } from '@/Class/Task.ts';
import { Column } from '@/Class/Column.ts';
import { VueDraggable, type SortableEvent } from 'vue-draggable-plus';
import type { status } from '../Class/Task.ts';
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
function supArt(e:MouseEvent,col:Column)
{
    const idTask = +(e.target as HTMLElement).closest('article')?.dataset.id!;
    const task = col.tabTask.findIndex(t=>t.id === idTask);
    col.tabTask.splice(task,1)
}
</script>

<template> 
<div v-for="col in projet.kanban" :key="col.id">
    <header class="header">
        <h3>{{ col.nom }}</h3>
        <button @click="openDial(col)">➕</button>
    </header>
    <div class="col" @dblclick="supArt($event,col)">
        <VueDraggable class="dropCol" v-model="col.tabTask" item-key="id" group="Tasks" @add="(e)=>onDragChange(e,col)">
            <article v-for="task in col.tabTask" :key="task.id" :data-id="task.id">
                <header class="headArticle">
                    <h4>{{ task.nom }}</h4>
                    <button :popovertarget="'pop-' + task.id">⁝</button>
                    <div :id="'pop-' + task.id" popover>
                        <input type="text" :value="task.nom">
                        <textarea name="" id="" :value="task.desc"></textarea>
                        <select name="" id=""  v-model="task.prio">
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                                <option value="none">None</option>
                        </select>
                        <button>supprimer</button>
                        <button>Modifier</button>
                    </div>   
                </header>
                <p>{{ task.desc }}</p>
                <span v-if="task.prio !='none'"><div class="pastille" :class="task.prio"></div>{{ task.prio }}</span>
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
                height: 100px;
                background-color: var(--bg-main-color);
                .headArticle{
                    height: fit-content;
                    display: flex;
                    flex: 1;
                    justify-content: space-between;
                    h4
                    {
                        margin: 0;
                        width: 100%;
                        text-align: center;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    button{
                        background-color: var(--bg-main-color);
                        cursor: pointer;
                        border: none;
                        font-weight: bold;
                        font-size: 1.2rem;
                    }
                }
                p
                {
                    padding: 10px;
                    margin: 0;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                span {
                    display: flex;
                    gap: 10px;
                    .pastille
                    {
                        width: 20px;
                        height: 20px;
                        border-radius: 100%;
                    }
                    .high
                    {
                        background-color: red;
                    }
                    .medium
                    {
                        background-color: orange;
                    }
                    .low
                    {
                        background-color: yellowgreen;
                    }
                }
        }
        }
      }
    }

</style>