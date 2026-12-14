<script setup lang="ts">

import { onMounted, ref, watch } from "vue";
import HeaderGeneral from "./Components/HeaderGeneral.vue";
import HeaderAllProject from "./Components/HeaderAllProject.vue";
import ProjectArticle from "./Components/ProjectArticle.vue";
import HeaderProject from "./Components/HeaderProject.vue";
import ColumnProject from "./Components/ColumnProject.vue";
import { Project } from "./Class/Project.ts";
import { Column } from "./Class/Column.ts";
import { Task } from "./Class/Task.ts";

const projects = ref<Project[]>([]);
const y = ref();
watch(projects, () => {
  localStorage.setItem('tabProjects', JSON.stringify(projects.value));
},{deep : true})
onMounted(() => {
  /**@x variable temporaire pour recuperer les projets localstorage
   * @u  variable temporaire pour recuperer le cont des id task
   * @y variable temporaire pour parse le localstorage
  */
  const x = localStorage.getItem('tabProjects');
  const u = Number(localStorage.getItem('cont'));
  if (!x) return
  y.value = JSON.parse(x);
  const z :Project[]= y.value.map((projet: Project) => new Project(projet.nom, projet.desc, projet.id, projet.date, projet.kanban.map((col: Column) => new Column(col.nom, col.id, col.tabTask.map((task: Task) => new Task(task.nom, task.desc, task.columId, task.prio,task.id,u??undefined)))
  )))
  
  projects.value = z;
})
const activeProject = ref<Project | null>(null);
function addProject(_Nom: string, _Desc: string) {
  const newProject = new Project(_Nom, _Desc);
  projects.value.push(newProject);
}
function supProject(_Project:Project)
{
  const indexProject = projects.value.findIndex(p=>p.id === _Project.id)
  projects.value.splice(indexProject,1);
}
</script>




<template>
  <HeaderGeneral @openProject="activeProject = null" />
  <main>
    <section v-if="!activeProject">
      <HeaderAllProject @envoi="addProject"/>
      <!-- <pre>{{ projects }}</pre> -->
      <ProjectArticle @open="(a: Project) => activeProject = a" v-for="project in projects" :key="project.id":project="project" @rmP="supProject($event)"/>
    </section>
    <section v-else class="pageProject">
      <HeaderProject :projet="activeProject"/>
      <ColumnProject :projet="activeProject"/>
    </section>
  </main>
</template>
<style >
@import url(./assets/css/main.css);
.pageProject
{
    height: calc(100% - 80px);
    display:flex;
  }

</style>