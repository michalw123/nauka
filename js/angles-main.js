import { startApp } from './app.js';
import { ANGLES_SUBJECT } from './data/angles-subject.js';

startApp(document.getElementById('app'), window.localStorage, [ANGLES_SUBJECT], 'oliwia');
