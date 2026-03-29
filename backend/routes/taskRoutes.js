const router = require('express').Router();
const role = require('../middleware/roleMiddleware');
const auth = require('../middleware/authMiddleware');
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// ALL PROTECTED
router.post('/', auth, createTask);
router.get('/', auth, getTasks);
router.put('/:id', auth, updateTask);
router.delete('/:id', auth, role('admin'), deleteTask);

module.exports = router;



