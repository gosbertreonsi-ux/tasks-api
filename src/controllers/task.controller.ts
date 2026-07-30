import {Request,Response} from "express";
import { tasks } from "../models/task.model";
import{ createTaskSchema } from "../validators/task.validator";
import updateTaskScheme = require("../validators/task.validator");

export const getTasks = (req:Request,res:Response)=>{
    res.json({
        success:true,
        data:tasks
    });
};

export const getTaskById = (req:Request,res:Response)=>{
    const id = Number(req.params.id);
    const task = tasks.find(task=>task.id === id);

    if(!task){
        return res.status(404).json({
            success:false,
            message:"Task not found"
        });
    }

    res.json({
        success:true,
        message:task
    });
};

export const createTask = (req:Request,res:Response)=>{
    const result = createTaskSchema.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            success:false,
            message:"Validation failed",
            errors:result.error.issues
        });
    }

    const {title,completed} = result.data;

    const newTask = {
        id:tasks.length + 1,
        title,
        completed
    };

    tasks.push(newTask);

    res.status(201).json({
        success:true,
        data:newTask
    });
};

export const updateTask = (req:Request,res:Response)=>{
    const id = Number(req.params.id);
    const result = updateTaskScheme.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            success:false,
            message:"Validation failed",
            errors:result.error.issues
        });
    }

    const task = tasks.find(task=>task.id === id);

    if(!task){
        return res.status(401).json({
            success:false,
            message:"Task not found"
        });
    }

    if(title!== undefined){
        task.title = title;
    }

    if(completed !== undefined){
        task.completed = completed;
    }

    res.json({
        success:true,
        data:task
    });
};

export const deleteTask = (req:Request,res:Response)=>{
    const id = Number(req.params.id);

    const index = tasks.findIndex(task=>task.id === id);

    if(index === -1){
        return res.status(404).json({
            success:false,
            message:"Task not found"
        });
    }

    const deletedTask = tasks.splice(index,1);

    res.json({
        success:true,
        message:"Task deleted successfully",
        data:deletedTask[0]
    });
};