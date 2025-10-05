import {Request, Response} from 'express';
import { AppDataSource } from '../config/data-source';
import { Todo } from '../entities/Todo';

const todoRepository = AppDataSource.getRepository(Todo);

export const getTodos = async (req: Request, res: Response) => {
    try{
        const todos = await todoRepository.find();
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching todos', error });

    }
};

export const createTodo = async (req: Request, res: Response) => {
    try {
        const { title } = req.body;
        const newTodo = todoRepository.create({ title});
        await todoRepository.save(newTodo);
        res.status(201).json(newTodo);
    } catch (error) {
        res.status(500).json({ message: 'Error creating todo', error });
    }
};

export const updateTodo = async (req: Request, res: Response) => {
    try{
    const { id } = req.params;
    const { title, completed } = req.body;

    const todo = await todoRepository.findOneBy({ id: Number(id)});
    if (!todo) return res.status(404).json({message: 'Todo not found'});

    todo.title = title ?? todo.title;
    todo.completed = completed ?? todo.completed;

    await todoRepository.save(todo);
    res.json(todo);
    } catch (error) {
        res.status(500).json({ message: 'Error updating todo', error });
    }
};

export const toggleTodoComplete = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        
        const todo = await todoRepository.findOneBy({ id: Number(id) });
        if (!todo) return res.status(404).json({ message: 'Todo not found' });

        // Toggle the completed status
        todo.completed = !todo.completed;
        
        await todoRepository.save(todo);
        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: 'Error toggling todo completion', error });
    }
};

export const deleteTodo = async (req: Request, res: Response) => {
    try{
        const { id} = req.params;
        const result = await todoRepository.delete(id);

        if (result.affected === 0) 
            return res.status(404).json({ message: 'Todo not found'});

        res.json({ message: 'Todo deleted successfully' });

    } catch (error) {
        res.status(500).json({ message: 'Error deleting todo', error });
    }
};