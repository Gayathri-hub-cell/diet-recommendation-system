import bcrypt from "bcryptjs";

import { data_source } from "../config/database";

import { users } from "../entity/user";
 
const userRepo = data_source.getRepository(users);
 


export const signup = async (data: {

  username: string;

  email: string;

  fullname: string;

  password: string;

}) => {

  const { username, email, fullname, password } = data;
 
  if (!username || !email || !fullname || !password) {

    throw new Error("All fields are required");

  }
 
  const existingUser = await userRepo.findOne({

    where: [{ email }, { username }],

  });
 
  if (existingUser) {

    throw new Error("User already exists");

  }
 

 
  const user = userRepo.create({

    username,

    email,

    fullname,

    password,

  });
 
  await userRepo.save(user);
 
  return {

    success: true,

    message: "User saved successfully",

  };

};
 
export const login = async (data: {

  email: string;

  password: string;

}) => {

  const { email, password } = data;
 
  if (!email || !password) {

    return { success: false };

  }
 
  const user = await userRepo.findOne({ where: { email } });
 
  if (!user) {

    return { success: false };

  }
 
 
  if (password!=user.password) {

    return { success: false };

  }
 
  return {

    success: true,

  };

};

 