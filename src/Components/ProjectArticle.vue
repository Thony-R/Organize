<script setup lang="ts">
import { Project } from '@/Class/Project.ts';
defineProps<{ project: Project }>();

function emitup()
{

}
</script>

<template>
    <article class="projet">
        <img src="../assets/img/fold.svg" alt="icone du projet">
        <div class="projet__Info">
            <div>
                <h2>{{ project.nom }}</h2>
                <button @click="$emit('rmP',project)">⁝</button>
            </div>
            <p class="projet__Info__desc">{{ project.desc }}</p>
            <p>Date de création <time datetime="2026-12-03">{{ project.dateformatte }}</time></p>
            <button @click="$emit('open', project)">Ouvir le projet <span>→</span></button>
        </div>
    </article>
</template>

<style scoped>
.projet {
    width: 300px;
    background-color: var(--text-main-color);
    color: var(--bg-main-color);
    padding: 10px;
    display: grid;
    grid-template-columns: 25% 1fr;
    border-radius: 25px;

    img {
        align-self: center;
        justify-self: center;
        background-color: var(--bg-color);
        border-radius: 5px;
    }

    .projet__Info {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        div
        {
            display: flex;
            button
            {
                font-weight: bold;
                font-size: 1.5rem;
                color: var(--bg-main-color);
                width: fit-content;
                padding: 10px;
                background-color: var(--text-main-color);
            }
        }
        p,
        h2 {
            margin: 0;
            min-width: 0;
        }

        h2 {
            width: 100%;
            padding: 5px 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        .projet__Info__desc {
            width: 100%;
            overflow: hidden;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            line-clamp: 2;
            -webkit-box-orient: vertical;
        }

        button {
            cursor: pointer;
            text-decoration: none;
            align-self: center;
            display: flex;
            justify-content: center;
            gap: 15px;
            color: var(--text-main-color);
            background-color: var(--bg-main-color);
            width: 100%;
            border-radius: 5px;
            padding: 5px 0;
            border: none;
        }
    }
}
</style>