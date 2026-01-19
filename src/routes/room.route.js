const express = require('express');
const app = express.Router();
const controller = require('../controllers/room.controller');

app.get('/',
    // #swagger.tags = ['Room']
    // #swagger.description = ดึงข้อมูลสมาชิก
    controller.getRooms);

app.get('/:id',
   // #swagger.tags = ['Room']
  // #swagger.description = ดึงข้อมูลสมาชิกตาม I
    controller.getRoomById);

app.post('/',
    // #swagger.tags = ['Room']
    // #swagger.description = เพิ่มสมาชิกใหม่
    controller.createRoom);

app.put('/:id',
    // #swagger.tags = ['Room']
    // #swagger.description = แก้ไขข้อมูลสมาชิกตาม ID
    controller.updateRoom);
    // #swagger.tags = ['Room']
app.delete('/:id', controller.deleteRoom);

module.exports = app;