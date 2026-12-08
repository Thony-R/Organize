<script setup lang="ts">

import { Project } from '@/Class/Project.ts';
defineProps<{project:Project}>();

</script>

<template>
    <article class="projet">
        <img src="../assets/img/fold.svg" alt="icone du projet">
        <div class="projet__Info">
            <h2>{{ project.nom }}</h2>
            <p class="projet__Info__desc">{{ project.desc }}</p>
            <p>Date de création <time datetime="2026-12-03">{{ project.dateformatte }}</time></p>
            <button @click="$emit('open',project)">Ouvir le projet <span>→</span></button>
        </div>
    </article>
</template>