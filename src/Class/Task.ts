export type status = 'high'|'medium'|'low'|'none';
export class Task
{
    static cont : number = 1;
    id : number;
    nom : string;
    desc : string;
    prio :status;
    columId :number;
    tache : Task[]=[];
    //  =============================================================================
    constructor(_Name:string,_Desc:string,_ColumId:number,_Prio:status,_Id?:number,_Cont?:number)
    {
        Task.cont = _Cont ?? Task.cont;
        this.id = _Id ?? Task.cont++;
        this.nom = _Name;
        this.desc = _Desc;
        this.columId = _ColumId;
        this.prio = _Prio;
        localStorage.setItem("cont", String(Task.cont))
    }
    //  =============================================================================
    rm(_tabTask:Task[]):void
    {
        const indicetask = _tabTask.findIndex(t=>t.id === this.id);
        _tabTask.splice(indicetask,1);
        localStorage.setItem("cont", String(Task.cont))
    }
    //  =============================================================================
    maj(_Name?:string,_Desc?:string,_ColumId?:number):void
    {
        this.nom = _Name ?? this.nom;
        this.desc = _Desc ?? this.desc;
        this.columId = _ColumId ?? this.columId;
    }
}