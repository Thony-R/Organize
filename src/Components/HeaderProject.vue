<script setup lang="ts">
import { Project } from '@/Class/Project.ts';
defineProps<{projet:Project}>();

</script>

<template>
    <header>
        <img src="../assets/img/fold.svg" alt="icone dossier">
        <div>
            <h2>{{ projet.nom }}</h2>
            <p>{{ projet.desc }}</p>
        </div>

    </header>
</template>

<style scoped>
header
{
    width: 100%;
    height: 80px;
    display: flex;
    align-items: center;
    gap:1rem;
    border-bottom: 2px solid;
    padding-bottom: 10px;
    img
    {
        height: 74px;
        background-color: #1E294D;
        border-radius: 15px;
    }
    div
    {
        display: flex;
        flex-direction: column;
        gap: 10px;
        h2,p
        {
            margin: 0;
        };
    }
}
</style>