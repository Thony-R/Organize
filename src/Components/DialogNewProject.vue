<script setup lang="ts">
import type { status } from "@/Class/Task";
import { ref, watch } from "vue";

const nProject = ref<HTMLDialogElement>();
const props = defineProps<{opened:boolean}>();
const emit = defineEmits<{envoi:[string,string]}>()

const formObj = 
ref({
    nom : "",
    desc : "",
})

watch(()=>props.opened,()=>{
    if(props.opened)
    {
        nProject.value?.showModal();
    }else
    {
        nProject.value?.close();
    }
    });
function validate()
{
    emit('envoi',formObj.value.nom,formObj.value.desc);
    formObj.value.nom ='';
    formObj.value.desc = '';
}
</script>

<template>
    <dialog ref="nProject" id="nProject">
        <div>
            <span>Nouveau Projet</span>
            <form action="">
                <label for=""><input type="text" id="projetNom" placeholder="Nom du projet" v-model="formObj.nom"></label>
                <label for=""><textarea name="" id="projetDesc" placeholder="Votre description..." v-model="formObj.desc"></textarea></label>
                <button id="createP" @click.prevent="validate">Crée le projet</button>
            </form>
        </div>
    </dialog>
</template>