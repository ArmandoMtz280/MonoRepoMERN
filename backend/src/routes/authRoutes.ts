import { Router } from "express";

const router = Router(); // Router para Autenticacion
      router.get("/", (req, res) => {
          res.send("desde /api/auth")
      })

export default router;