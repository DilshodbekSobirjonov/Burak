import express, { Request, Response } from "express";
import {T} from "../libs/types/common"
import MemberService from "../models/Member.service"

const restaurantController: T = {}
restaurantController.goHome = (req: Request, res: Response)  => {
    try {
        res.send("home page")
    } catch (err) {
        console.log('error on home page', err)
    }
}

restaurantController.getLogin = (req: Request, res: Response)  => {
    try {
        res.send("login page")
    } catch (err) {
        console.log('error on login page', err)
    }
}

restaurantController.getSignUp = (req: Request, res: Response)  => {
    try {
        res.send("signup page")
    } catch (err) {
        console.log('error on signup page', err)
    }
}

export default restaurantController