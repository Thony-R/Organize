<script setup lang="ts">
import { ref, watch } from 'vue'
const prefBool = window.matchMedia('(prefers-color-scheme:dark)')?true:false;
const bool =ref<boolean>(prefBool)
watch(bool,()=>
{
    const body = document.querySelector('body') as HTMLElement;
    body.className = bool.value ? 'dark' :'light'
})
</script>

<template>
        <header class="headerG">
            <h1>OPKC</h1>
            <nav>
                <ul>
                    <li @click="$emit('openProject')"><img src="../assets/img/icons8-home.svg" alt="icone">Mes projets</li>
                    <li><img src="../assets/img/reglage.svg" alt="">Paramètres</li>
                </ul>
            </nav>
            <label class="switch" for="checkTheme">
                <input type="checkbox" id="checkTheme" v-model="bool">
                <span class="slider"></span>
            </label>
        </header>
</template>