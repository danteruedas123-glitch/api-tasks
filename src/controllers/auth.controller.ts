import { Request, Response } from 'express';
import { supabase } from '../config/database';

export class AuthController {

  async register(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: 'Email y contraseña son requeridos'
      });
      return;
    }

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      res.status(400).json({ success: false, message: error.message });
      return;
    }

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: { user: data.user }
    });
  }

  async login(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: 'Email y contraseña son requeridos'
      });
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      res.status(401).json({ success: false, message: error.message });
      return;
    }

    res.json({
      success: true,
      message: 'Login exitoso',
      data: {
        user: data.user,
        token: data.session?.access_token
      }
    });
  }

  async logout(req: Request, res: Response): Promise<void> {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];

    if (token) {
      await supabase.auth.admin.signOut(token);
    }

    res.json({ success: true, message: 'Sesión cerrada exitosamente' });
  }

  async me(req: Request, res: Response): Promise<void> {
    res.json({
      success: true,
      data: { user: req.user }
    });
  }
}

export const authController = new AuthController();