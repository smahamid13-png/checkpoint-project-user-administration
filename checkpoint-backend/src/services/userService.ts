import User  from "../models/userModel.js";
import { retryOperation } from "../utils/retry.js";

export async function getAllUsers() {
  return retryOperation(async () => {
    return await User.find();
  });
}

export async function createUser(firstName: string, lastName: string, emailAddress: string, password: string) {
    return retryOperation(async () => {
        const existingUser = await User.findOne({ emailAddress });
        if (existingUser) {
            console.log(existingUser);
            throw new Error("User already exists");
        }
        const newUser = new User({ firstName, lastName, emailAddress, password });
        return newUser.save();
    });
}

export async function deleteUser(id: string) {
    return retryOperation(async () => {
        const user = await User.findByIdAndDelete(id); 
        if (!user) {
            throw new Error("User not found");
        }
        return user;
    });
}