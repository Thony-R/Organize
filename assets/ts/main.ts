import { Task } from "./Task";
import { Column } from "./Column";

function affichageTache(_tabCol:Column[],_Doms:NodeListOf<HTMLDivElement>)
{
    _Doms.forEach(df=>{
        df.replaceChildren();
    })
    _tabCol.forEach(e=>{

        e.tabTask.forEach((te)=>{
            console.log(te);
            const art = document.createElement("article");
            art.className = "task";
            art.id = `task-${te.id}`;
            art.draggable = true;
            const titre = document.createElement("h3");
            titre.textContent = te.nom;
            const desc = document.createElement("p");
            desc.textContent = te.desc;
            const span = document.createElement("span");
            span.textContent =`id : ${te.id}, col ID : ${te.columId}`
            art.append(titre,desc,span);
            art.addEventListener("dragstart",event=>{
                event.dataTransfer!.effectAllowed = "move";
                event.dataTransfer!.setData("text/plain", art.id)
                art.classList.add("test");
            })
            art.addEventListener("dblclick",()=>{
                te.rm(e.tabTask);
                affichageTache(_tabCol,_Doms);
                localStorage.setItem("x",JSON.stringify(_tabCol))
            })
            art.addEventListener("dragend",(e)=>{
                e.preventDefault();
                art.classList.remove("test");
        })
            _Doms[e.id-1].append(art);
        })
    })
}
// à renommer
function listener(_Dom:NodeListOf<HTMLDivElement>,_TabCol:Column[]):void
{
    const btnAdd = document.querySelectorAll(".add") as NodeListOf<HTMLButtonElement>;
    const modalTask =document.getElementById("nTache") as HTMLDialogElement;

        // pas ok mais ça marche
    let btnId :number;
    btnAdd.forEach(btn=>{
        btn.addEventListener("click",()=>{
            modalTask.showModal();
            btnId = +btn.id

        })
    })
    modalTask.addEventListener("click", (e) => {
    if (e.target === modalTask) {
        modalTask.close();
    }
    });   
    const btnEnr = document.getElementById("enregistrer") as HTMLButtonElement;
    btnEnr.addEventListener("click",(e)=>
    {
        e.preventDefault();
        const nomIn= document.getElementById("nom") as HTMLInputElement;
        const descIn = document.getElementById("desc") as HTMLTextAreaElement;

        const tache = new Task(nomIn.value,descIn.value,btnId);
        const inexcol = _TabCol.findIndex(e=>e.id === btnId);
        _TabCol[inexcol].tabTask.push(tache);
        nomIn.value = "";
        descIn.value = "";
        localStorage.setItem("x",JSON.stringify(_TabCol));
        affichageTache(_TabCol,_Dom);
        modalTask.close();
    })
}
function affCol(_tabCol:Column[],_Dom:HTMLElement):void
{
    _tabCol.forEach(e=>{
        const sect = document.createElement("section");
        sect.className = `col${e.id}`;
        const header = document.createElement("header");
        header.className = "headSect";
        const titre = document.createElement("h2");
        titre.textContent = e.nom;
        const btn = document.createElement("button");
        btn.id = String(e.id);
        btn.className = "add";
        btn.textContent = "➕";
        header.append(titre,btn);
        const div = document.createElement("div");
        div.className = "todo";
        div.id = sect.className;
        sect.append(header,div);
        
        _Dom.appendChild(sect);

    })
}
function generateCol(_TabName:string[]):Column[]
{
    const tabCol : Column[] = []; 
    for(let i = 0;i<_TabName.length;i++)
    {
        const col = new Column(_TabName[i])
        tabCol.push(col);
    }
    return tabCol;
}
function main():void
{
    const cont : number = localStorage.getItem("cont") ? Number(localStorage.getItem("cont")) : 0;
    Task.cont = cont;
    const tabColName = ["Task","In Process","Finish"];
    const mainDom = document.querySelector('main') as HTMLElement;
    let tabCol = localStorage.getItem("x") ? JSON.parse(localStorage.getItem("x")!) : generateCol(tabColName);
    tabCol.forEach((col:Column,index:number)=>{
        tabCol[index].tabTask = col.tabTask.map((t:Task)=>new Task(t.nom,t.desc,t.columId,t.id,cont))
    });
    affCol(tabCol,mainDom);
    const colDom = document.querySelectorAll(".todo") as NodeListOf<HTMLDivElement>;
    affichageTache(tabCol,colDom);

    localStorage.setItem("x",JSON.stringify(tabCol));

    listener(colDom,tabCol);

    const dragDom = document.querySelectorAll(".task") as NodeListOf<HTMLElement>;

    dragDom.forEach(e=>{
        e.addEventListener("dragstart",event=>{
            event.dataTransfer!.effectAllowed = "move";
            event.dataTransfer!.setData("text/plain", e.id)
            e.classList.add("test");
        })
        e.addEventListener("dragend",()=>{
            e.classList.remove("test");
        })
    })
    colDom.forEach(col=>{
        col.addEventListener("dragover",(e)=>{
            e.preventDefault();
            const drag = document.querySelector(".test");
            col.appendChild(drag!);
            const after = getDragElement(col,e.clientY);
            console.log(after);
            after?.before(drag!)
            e.dataTransfer!.dropEffect = "move";
        })
        col.addEventListener("drop", (event) => {
            event.preventDefault();
            const id = event.dataTransfer?.getData("text/plain");
            if (!id) return;                         
            const el = document.getElementById(id);
            if (!el) return;
            console.log(col);     
            console.log(el)
            const after = getDragElement(col,event.clientY);

            tabCol.forEach((colc:Column)=>{
                const tache =colc.tabTask.find((t:Task)=>t.id === +el.id.slice(5));

                if(tache)
                {
                    tache.maj(undefined,undefined,+col.id.slice(3))
                    const index = after ? tabCol[(+col.id.slice(3)-1)].tabTask.findIndex((t:Task)=> t.id === +after.id.slice(5)) - 1 : null; 
                    if(after)
                    {
                        tabCol[(+col.id.slice(3)-1)].tabTask.splice(index,0,tache);
                    }
                    else
                    {
                        tabCol[(+col.id.slice(3)-1)].tabTask.push(tache);
                    }
                    
                    tache.rm(colc.tabTask);
                    localStorage.setItem("x",JSON.stringify(tabCol));
                }

            })
            
            
            after?.before(el);

        });
    })
}
main();
// A voir Pour Comprendre
function getDragElement(container: HTMLElement, y: number): HTMLElement | null
{
    const dragable = [...container.querySelectorAll<HTMLElement>(".task:not(.test)")];
    return dragable.reduce<{ offset: number; element: HTMLElement | null }>(
        (closest, child) => {
            // pas compris
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset, element: child };
            }
            return closest;
        },
        { offset: Number.NEGATIVE_INFINITY, element: null }
    ).element;
}   