import express, { Request, Response } from "express";
import {T} from "../libs/types/common"
import MemberService from "../models/Member.service"
import { MemberType } from "../libs/enums/member.enum"
import { MemberInput } from "../libs/types/member";
import Errors, { HttpCode, Message } from "../libs/errors";


const restaurantController: T = {}
restaurantController.goHome = (req: Request, res: Response)  => {
    try {
        console.log('homepage')
        res.send("home page")
    } catch (err) {
        console.log('error on home page', err)
    }
}

restaurantController.getLogin = (req: Request, res: Response)  => {
    try {
        console.log('login')
        res.send("login page")
    } catch (err) {
        console.log('error on login page', err)
    }
}

restaurantController.getSignUp = (req: Request, res: Response)  => {
    try {
        console.log('signup')
        res.send("signup page")
    } catch (err) {
        console.log('error on signup page', err)
    }
}

restaurantController.processLogin = (req: Request, res: Response)  => {
    try {
        console.log('process login')
        res.send('done')
    } catch (err) {
        console.log('error on signup page', err)
    }
}

restaurantController.processSignup = async (req: Request, res: Response) => {
  try {
    console.log("processSignup");
    console.log("body:", req.body);

    const newMember: MemberInput = req.body;
    newMember.memberType = MemberType.RESTAURANT;

    const memberService = new MemberService();
    const result = await memberService.processSignup(newMember);

    res.send(result);
  } catch (err) {
    console.log("Error, processSignup:", err);
    res.send(err)
  }
};

export default restaurantController;
