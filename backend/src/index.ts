import express, { Request, Response, NextFunction } from 'express';
import productosRouter from './routes/productos';
import pedidosRouter from './routes/pedidos';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const NODE_NAME = process.env.NODE_NAME || 'nodo-1';

app.use(express.json());

// Encabezado de identificación del nodo del clúster (Fase 3)
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Served-By', NODE_NAME);
  next();
});

// Endpoint de salud (Edgar)
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'oricci-backend', node: NODE_NAME });
});

// Rutas de catálogo y pedidos (Leonardo y Ricardo)
app.use('/api/productos', productosRouter);
app.use('/api/pedidos', pedidosRouter);

app.listen(PORT, () => {
  console.log(`Servidor [${NODE_NAME}] funcionando en http://localhost:${PORT}`);
});