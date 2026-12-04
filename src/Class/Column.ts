import { Task } from "./Task.js";

export class Column
{
    static cont : number = 1;
    id : number;
    nom : string;
    tabTask : Task[] = [];
    //  =============================================================================
    constructor(_Name:string,_Id?:number)
    {
        this.id = _Id ?? Column.cont++;
        this.nom =  _Name;
    }
    //  =============================================================================
    maj(_Name?:string,_Task?:Task)
    {
        this.nom = _Name ?? this.nom;
        if(_Task)
        {
            this.tabTask.push(_Task); 
        }
    }
}