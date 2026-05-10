import { Router } from 'express';
import { taskController } from '../controllers/task.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createTaskSchema, updateTaskSchema } from '../schemas/task.schema';

export const taskRouter = Router();

taskRouter.use(authMiddleware);

taskRouter.get('/',    taskController.getAll.bind(taskController));
taskRouter.get('/:id', taskController.getById.bind(taskController));
taskRouter.post('/',   validate(createTaskSchema), taskController.create.bind(taskController));
taskRouter.put('/:id', validate(updateTaskSchema), taskController.update.bind(taskController));
taskRouter.delete('/:id', taskController.delete.bind(taskController));