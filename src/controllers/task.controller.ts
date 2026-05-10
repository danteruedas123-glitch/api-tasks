import { Request, Response } from 'express';
import { taskService } from '../services/task.service';

export class TaskController {

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const { priority, completed } = req.query;

      let tasks;

      if (priority) {
        tasks = await taskService.getTasksByPriority(priority as string, userId);
      } else if (completed !== undefined) {
        tasks = await taskService.getCompletedTasks(completed === 'true', userId);
      } else {
        tasks = await taskService.getAllTasks(userId);
      }

      res.json({ success: true, count: tasks.length, data: tasks });
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message });
    }
  }

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const task = await taskService.getTaskById(req.params.id, req.user!.id);

      if (!task) {
        res.status(404).json({ success: false, message: 'Tarea no encontrada' });
        return;
      }

      res.json({ success: true, data: task });
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message });
    }
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const task = await taskService.createTask(req.body, req.user!.id);
      res.status(201).json({ success: true, message: 'Tarea creada', data: task });
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const task = await taskService.updateTask(req.params.id, req.body, req.user!.id);

      if (!task) {
        res.status(404).json({ success: false, message: 'Tarea no encontrada' });
        return;
      }

      res.json({ success: true, message: 'Tarea actualizada', data: task });
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      await taskService.deleteTask(req.params.id, req.user!.id);
      res.json({ success: true, message: 'Tarea eliminada' });
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message });
    }
  }
}

export const taskController = new TaskController();