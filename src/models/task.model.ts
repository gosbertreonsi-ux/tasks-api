export type Task = {
    id:string;
    title:string;
    completed:boolean;
};

export const tasks: Task[] = [
    {
        id:2,
        title:"Learn Node.js",
        completed:true
    },
    {
        id:2,
        title:"Lear Express",
        completed:false
    }
];