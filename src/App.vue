<script setup lang="ts">

import { ref } from "vue";
import HeaderGeneral from "./Components/HeaderGeneral.vue";
import HeaderProject from "./Components/HeaderProject.vue";
import ProjectArticle from "./Components/ProjectArticle.vue";
import { Project } from "./Class/Project.ts";

const projects= ref<Project[]>([]);
const activeProject = ref<Project|null>(null);
function addProject(_Nom:string,_Desc:string)
{
  const newProject = new Project(_Nom,_Desc);
  projects.value.push(newProject);
}
</script>

<template>
  <HeaderGeneral @caca="activeProject = null"/>
  <main>
    <section v-if="!activeProject">
      <HeaderProject @envoi="addProject"/>
      <ProjectArticle @open="(a:Project)=>activeProject=a" v-for="project in projects" :key="project.id" :project="project"/>
    </section>
    <section v-else >
      <h1>{{ activeProject?.nom }}</h1>
    </section>
  </main>
</template>

 