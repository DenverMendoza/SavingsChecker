import { createUserService, deleteUserService, getAllUsersService, getUserByIdService, updateUserService } from "../models/userModel.js";

const handleResponse = (res, status, message, data = null) => {
    res.status(status).json({
        status,
        message,
        data,
    });
};

export const createUser = async (req, res, next) => {
    const { Description, Cost, Date } = req.body;
    try{
        const newUser = await createUserService(Description, Cost, Date);
        handleResponse(res, 201, "User created successfully", newUser);
    } catch (err){
        next(err);
    }
};

export const getAllUsers = async (req, res, next) => {
    try{
        const users = await getAllUsersService();
        handleResponse(res, 200, "Users fetched successfully", users);
    } catch (err){
        next(err);
    }
};

export const getUserById = async (req, res, next) => {
    try{
        const user = await getUserByIdService(req.params.id);
        if(!user){
            handleResponse(res, 401, "No user found");
        }
        else{
            handleResponse(res, 201, "User created successfully", user);
        }   
    } catch (err){
        next(err);
    }
};

export const updateUser = async (req, res, next) => {
    const { Description, Cost, Date } = req.body;
    try{
        const updatedUser = await updateUserService(req.params.id, Description, Cost, Date);
        if(!updatedUser){
            handleResponse(res, 401, "No user found");
        }
        else{
            handleResponse(res, 201, "User created successfully", updatedUser);
        }   
    } catch (err){
        next(err);
    }
};

export const deleteUser = async (req, res, next) => {
    try{
        const deletedUser = await deleteUserService(req.params.id);
        if(!deletedUser){
            handleResponse(res, 401, "No user found");
        }
        else{
            handleResponse(res, 201, "User created successfully", deletedUser);
        }   
    } catch (err){
        next(err);
    }
};