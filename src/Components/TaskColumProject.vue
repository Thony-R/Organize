<script setup lang="ts">
import ModifTaskColumnProject from './ModifTaskColumnProject.vue';
import { Task } from '@/Class/Task.ts';
const propstask  = defineProps<{task:Task}>();
const emit = defineEmits<{rm:[Task]}>();
const task = propstask.task;
function rEnvoiP(_Task:Task)
{
    emit('rm',_Task);
}
</script>
<template>
    <article>
        <header class="headArticle">
            <h4>{{ propstask.task.nom }}</h4>
            <button :popovertarget="'pop-' + propstask.task.id">⁝</button>
            <ModifTaskColumnProject :task :id="'pop-' + propstask.task.id" popover @rm="rEnvoiP"/>
        </header>
        <p>{{ propstask.task.desc }}</p>
        <span v-if="propstask.task.prio != 'none'">
            <div class="pastille" :class="propstask.task.prio"></div>{{ propstask.task.prio }}
        </span>
    </article>
</template>

<style scoped>
     article
            {
                user-select: none;
                border-radius: 10px;
                padding: 1rem;
                width: 100%;
                height: 100px;
                background-color: var(--bg-main-color);
                .headArticle
                {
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
                    button
                    {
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
                span 
                {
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
</style>