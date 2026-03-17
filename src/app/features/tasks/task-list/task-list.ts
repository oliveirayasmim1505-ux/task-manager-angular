import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../shared/models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskList {

  filter: string = 'all';

  constructor(public taskService: TaskService) {}

  get tasks(): Task[] {

    const tasks = this.taskService.getTasks();

    if(this.filter === 'completed'){
      return tasks.filter(t => t.completed);
    }

    if(this.filter === 'pending'){
      return tasks.filter(t => !t.completed);
    }

    return tasks;
  }

  toggleTask(id:number){
    this.taskService.toggleTask(id);
  }

  deleteTask(id:number){
    this.taskService.deleteTask(id);
  }

}