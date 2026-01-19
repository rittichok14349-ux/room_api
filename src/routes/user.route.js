const express = require('express');
const app = express.Router();
const controller = require('../controllers/user.controller');

app.get('/', 
    // #swagger.tags = ['User']
    // #swagger.description = ดึงข้อมูลสมาชิก
    controller.getUsers);

app.get('/:id', 
    // #swagger.tags = ['User']
    // #swagger.description = ดึงข้อมูลสมาชิกตาม ID
    controller.getUserById);

app.post('/',
    // #swagger.tags = ['User']
    // #swagger.description = เพิ่มสมาชิกใหม่
    controller.createUser);

app.put('/:id', 
    // #swagger.tags = ['User']
    // #swagger.description = แก้ไขข้อมูลสมาชิกตาม ID
    controller.updateUser);

app.delete('/:id', 
    // #swagger.tags = ['User']
    controller.deleteUser);

module.exports = app;