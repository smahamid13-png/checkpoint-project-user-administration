import type { Request, Response } from "express";
import * as userService from "../services/userService.js";

export const getUsers = async (_req: Request, res: Response) => {
    try {
        const users = await userService.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const createUser = async (req: Request, res: Response) => {
    const { firstName, lastName, emailAddress, password } = req.body;
    if (!firstName || !lastName || !emailAddress || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        const newUser = await userService.createUser(firstName, lastName, emailAddress, password);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ message: "User already exists" });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await userService.deleteUser(id);
        res.json({ message: "User deleted" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
