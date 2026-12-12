import { startApp } from './app.js';
import { SUBJECTS } from './data/subjects.js';

startApp(document.getElementById('app'), window.localStorage, SUBJECTS, 'natan');
