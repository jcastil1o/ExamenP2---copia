import express from "express";
import ProductoController from "../controllers/productControllers.js";

const router = express.Router();


router.get('/', ProductoController.consultar);
router.post('/', ProductoController.insertar)
router.delete('/:id', ProductoController.eliminar)
router.get('/:id', ProductoController.consultarUno)

export default router