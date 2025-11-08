
import express from 'express';
import { createUser, deleteUser, getUsers, updateUser } from '../controller/userController.js';

const routes = express.Router();

routes.get('/users', getUsers)
routes.post('/create-user', createUser)
routes.patch('/update-user/:id', updateUser)
routes.delete('/delete-user/:id', deleteUser)

export {
    routes
}