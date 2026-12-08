<script setup lang="ts">

import { onMounted, ref, watch } from "vue";
import HeaderGeneral from "./Components/HeaderGeneral.vue";
import HeaderProject from "./Components/HeaderProject.vue";
import ProjectArticle from "./Components/ProjectArticle.vue";
import { Project } from "./Class/Project.ts";
import { Column } from "./Class/Column.ts";
import { Task } from "./Class/Task.ts";

const projects = ref<Project[]>([]);
const y = ref();
watch(projects, () => {
  localStorage.setItem('tabProjects', JSON.stringify(projects.value));
},{deep : true})
onMounted(() => {
  /**@x variable temporaire pour recuperer le localstorage 
   * @y variable temporaire pour parse le localstorage
  */
  const x = localStorage.getItem('tabProjects');
  if (!x) return
  y.value = JSON.parse(x);
  const z :Project[]= y.value.map((projet: Project) => new Project(projet.nom, projet.desc, projet.id, projet.date, projet.kanban.map((col: Column) => new Column(col.nom, col.id, col.tabTask.map((task: Task) => new Task(task.nom, task.desc, task.columId, task.id)))
  )))
  
  projects.value = z;
})
const activeProject = ref<Project | null>(null);
function addProject(_Nom: string, _Desc: string) {
  const newProject = new Project(_Nom, _Desc);
  projects.value.push(newProject);
}
</script>

<template>
  <HeaderGeneral @openProject="activeProject = null" />
  <main>
    <section v-if="!activeProject">
      <HeaderProject @envoi="addProject" />
      <!-- <pre>{{ projects }}</pre> -->
      <ProjectArticle @open="(a: Project) => activeProject = a" v-for="project in projects" :key="project.id"
        :project="project" />
    </section>
    <section v-else>
      <h1>{{ activeProject?.nom }}</h1>
    </section>
  </main>
</template>