import {Router} from 'express';
import { getTodos, createTodo, updateTodo, deleteTodo, toggleTodoComplete } from '../controllers/todoController';

const router = Router();

router.get("/", getTodos);
router.post("/", createTodo);
router.put("/:id", updateTodo);
router.patch("/:id/complete", toggleTodoComplete);
router.delete("/:id", deleteTodo);

export default router;