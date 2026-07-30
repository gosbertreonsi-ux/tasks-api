import {Request,Response,NextFunction} from "express";

export const errorHandler = (
    err:any,
    req:Request,
    res:Response,
    next:NextFunction
)=>{
    console.log("Error:",err);

    res.status(500).json({
        success:false,
        message:"Internal Server Error"
    });
};