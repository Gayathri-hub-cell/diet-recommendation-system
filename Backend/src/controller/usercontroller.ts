import { Request, Response, NextFunction, Router } from "express";

import { signup, login } from "../services/userservices";
 
const router: Router = Router();
 


router.post(

  "/save-user",

  async (req: Request, res: Response, next: NextFunction) => {

    try {

      const result = await signup(req.body);

      return res.status(201).json(result);
 

    } catch (error) {

      return next(error);

    }

  }

);
 


router.post(

  "/login",

  async (req: Request, res: Response, next: NextFunction) => {

    try {

      const result = await login(req.body);
 
      if (result.success) {

        return res.status(200).json({ message: "successful" });

      } else {

        return res.status(401).json({ message: "unauthorized" });

      }

    } catch (error) {

      return next(error);

    }

  }

);
 
export default router;

 