import { Router } from 'express';
import { body, param } from 'express-validator';
import { authRequired } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { listTasks, createTask, updateTask, deleteTask } from '../controllers/task.controller.js';

const router = Router();

router.use(authRequired);
router.get('/', listTasks);
router.post('/', [body('title').notEmpty(), body('status').optional().isIn(['To Do', 'In Progress', 'Completed'])], validate, createTask);
router.put('/:id', [param('id').isMongoId()], validate, updateTask);
router.delete('/:id', [param('id').isMongoId()], validate, deleteTask);

export default router;


