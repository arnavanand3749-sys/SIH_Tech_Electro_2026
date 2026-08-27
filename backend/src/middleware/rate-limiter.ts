import { Request, Response, NextFunction } from 'express';

const rateLimitMap = new Map<string, { count: number, resetTime: number }>();
const LIMIT = 100;
const WINDOW_MS = 60 * 1000;

export const rateLimiter = (req: Request, res: Response, next: NextFunction) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  
  let record = rateLimitMap.get(ip);
  if (!record || record.resetTime < now) {
    record = { count: 1, resetTime: now + WINDOW_MS };
    rateLimitMap.set(ip, record);
    return next();
  }
  
  if (record.count >= LIMIT) {
    return res.status(429).json({ error: 'Too many requests, please try again later.' });
  }
  
  record.count++;
  rateLimitMap.set(ip, record);
  next();
};
