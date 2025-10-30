// routes/employees.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// เพิ่มพนักงานใหม่
router.post('/', async (req, res) => {
  try {
    const { name, position, salary } = req.body;
    if (!name || !position || !salary) {
      return res.status(400).json({ message: 'กรอกข้อมูลไม่ครบ' });
    }

    const sql = 'INSERT INTO employees (name, position, salary) VALUES (?, ?, ?)';
    await db.execute(sql, [name, position, salary]);
    console.log('✅ Added new employee:', { name, position, salary });
    res.json({ message: 'Employee added successfully' });
  } catch (err) {
    console.error('❌ Insert error:', err);
    res.status(500).json({ message: 'Database error' });
  }
});

// ดึงข้อมูลพนักงานทั้งหมด
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM employees');
    res.json(rows);
  } catch (err) {
    console.error('❌ Query error:', err);
    res.status(500).json({ message: 'Database error' });
  }
});

// แก้ไขข้อมูลพนักงาน
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, position, salary } = req.body;
    if (!name || !position || !salary) {
      return res.status(400).json({ message: 'กรอกข้อมูลไม่ครบ' });
    }

    const sql = 'UPDATE employees SET name = ?, position = ?, salary = ? WHERE id = ?';
    await db.execute(sql, [name, position, salary, id]);
    console.log('📝 Updated employee:', { id, name, position, salary });
    res.json({ message: 'อัปเดตข้อมูลพนักงานเรียบร้อยแล้ว!' });
  } catch (err) {
    console.error('❌ Update error:', err);
    res.status(500).json({ message: 'Database error' });
  }
});

// ลบข้อมูลพนักงาน
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const sql = 'DELETE FROM employees WHERE id = ?';
    await db.execute(sql, [id]);
    console.log('🗑 Deleted employee ID:', id);
    res.json({ message: 'ลบพนักงานเรียบร้อยแล้ว!' });
  } catch (err) {
    console.error('❌ Delete error:', err);
    res.status(500).json({ message: 'Database error' });
  }
});

module.exports = router;
