import { Column } from "./Column.js";

export class Project
{
    static count = 0;
    id:number;
    nom:string;
    desc:string;
    date : Date;
    kanban : Column[] = [];
    //  =============================================================================
    constructor(_Nom:string,_Desc:string)
    {
        this.id = Project.count++;
        this.nom = _Nom;
        this.desc = _Desc;
        this.date = new Date;
        this.initColumn();
    }
    //  ==============================================================================
    initColumn():void 
    {
        const tabNameColumn : string[] = ["To-Do","In Process","finish"];
        tabNameColumn.forEach(e=>
        {
            this.addColumn(e);
        })
        
    }
    //  =============================================================================
    addColumn(_Name:string):void
    {
        const col = new Column(_Name);
        this.kanban.push(col);
    }
}