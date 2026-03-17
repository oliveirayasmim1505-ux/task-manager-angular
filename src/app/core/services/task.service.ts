import { Injectable } from '@angular/core';
import { Task } from '../../shared/models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasks: Task[] = [];

  constructor() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    }
  }

  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(title: string) {

    const newTask: Task = {
      id: Date.now(),
      title: title,
      completed: false
    };

    this.tasks.push(newTask);
    this.saveTasks();
  }

  toggleTask(id: number) {

    const task = this.tasks.find(t => t.id === id);

    if (task) {
      task.completed = !task.completed;
      this.saveTasks();
    }

  }

  deleteTask(id: number) {

    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveTasks();

  }

}