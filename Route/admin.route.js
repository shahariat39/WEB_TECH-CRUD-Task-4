const express = require('express');
const { getAllusersControllers, AllTaskControllers, taskByIdControllers, deleteTaskControllers, deleteUserControllers } = require('../Controller/admin.controller.js')
const { taskById } = require('../Model/admin.model.js');
const { verifyToken } = require('../Helper/authCheck.js');
const adminRouter = express.Router();


adminRouter.get('/users', verifyToken, getAllusersControllers);
adminRouter.get('/tasks', verifyToken, AllTaskControllers);
adminRouter.get('/task_id/:id', verifyToken, taskByIdControllers);
adminRouter.delete('/task/:id', verifyToken, deleteTaskControllers);
adminRouter.delete('/users/:id', verifyToken, deleteUserControllers);

module.exports = adminRouter;