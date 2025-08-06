// Vercel serverless function handler
import type { VercelRequest, VercelResponse } from '@vercel/node';

// Import your existing server routes
import authRoutes from '../server/routes/auth';
import billingRoutes from '../server/routes/billing';

export default function handler(req: VercelRequest, res: VercelResponse) {
  const { pathname } = new URL(req.url || '', `http://${req.headers.host}`);
  
  // Handle different API routes
  if (pathname.startsWith('/api/auth/')) {
    return authRoutes(req, res);
  }
  
  if (pathname.startsWith('/api/billing/')) {
    return billingRoutes(req, res);
  }
  
  // Default response
  res.status(404).json({ error: 'API route not found' });
}
