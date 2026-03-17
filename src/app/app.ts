import { Component } from '@angular/core';
import { TaskForm } from './features/tasks/task-form/task-form';
import { TaskList } from './features/tasks/task-list/task-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskForm, TaskList],
  templateUrl: './app.html'
})
export class App {}