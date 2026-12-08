<script setup lang="ts">
import { ref } from 'vue';
import DialogNewProject from './DialogNewProject.vue';

const opened = ref(false);
const emit = defineEmits<{envoi:[string,string]}>()

function recupEvent(_Nom:string,_Desc:string)
{
    opened.value = false;
    emit('envoi',_Nom,_Desc);
}
</script>
<template>
    <header class="headProjet">
        <div>
            <h2>Mes Projets</h2>
            <p>Accédez à vos projets et gérez-les facilemeent</p>
        </div>
        <div class="headProjet__Inter">
            <input type="search" placeholder="Rechercher un projet…">
            <button id="newproject" @click="opened=true">➕ Nouveau projet</button>
        </div>
    </header>
    <DialogNewProject ref="modal" :opened @envoi="recupEvent"/>
</template>