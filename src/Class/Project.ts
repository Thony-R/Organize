import { Column } from "./Column.js";

export class Project
{
    static count = 0;
    colIdCounter:number=0;
    id:number;
    nom:string;
    desc:string;
    date : Date;
    kanban : Column[] = [];
    //  =============================================================================
    constructor(_Nom:string,_Desc:string,_Id?:number,_Date?:Date,_Kanban?:Column[])
    {
        this.id = _Id ?? Project.count++;
        this.nom = _Nom;
        this.desc = _Desc;
        this.date = _Date?new Date(_Date):new Date();
        if(!_Kanban)
        {
            this.initColumn();
        }
        else
        {
            this.kanban = _Kanban;
        }
    }
    //  ==============================================================================
    get dateformatte():string
    {
        return this.date.toLocaleDateString();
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
        const col = new Column(_Name,this.colIdCounter++);
        this.kanban.push(col);
    }
}