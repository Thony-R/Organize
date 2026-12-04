// ===============================================
// function main():void
// {
//     const tabProject : Project[] = [];
//     const modalNewP = document.getElementById("nProject") as HTMLDialogElement;
//     const btnNewP = document.getElementById("newproject") as HTMLButtonElement;

//     btnNewP.addEventListener("click",()=>
//     {
//         modalNewP.showModal();
//         const btnCreatP = document.getElementById("createP") as HTMLButtonElement;
//         btnCreatP.addEventListener("click",()=>
//         {
//             // To-Do 
//             // - verif de saisie
//             const nomProject = document.getElementById("projetNom") as HTMLInputElement;
//             const descProject = document.getElementById("projetDesc") as HTMLTextAreaElement;

//             const newProject = new Project(nomProject.value.trim(),descProject.value.trim());
//             tabProject.push(newProject);
//             modalNewP.close();
//         })
//     })
// }
// main();


//  ====================================================================================
//  A voir Pour Comprendre

// function getDragElement(container: HTMLElement, y: number): HTMLElement | null
// {
//     const dragable = [...container.querySelectorAll<HTMLElement>(".task:not(.test)")];
//     return dragable.reduce<{ offset: number; element: HTMLElement | null }>(
//         (closest, child) => {
//             // pas compris
//             const box = child.getBoundingClientRect();
//             const offset = y - box.top - box.height / 2;
//             if (offset < 0 && offset > closest.offset) {
//                 return { offset, element: child };
//             }
//             return closest;
//         },
//         { offset: Number.NEGATIVE_INFINITY, element: null }
//     ).element;
// }  