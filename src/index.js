import './style.css';
import { createProject } from './project.js';
import { createTodo } from './todo.js';
import { loadHome } from './home.js'

const content = document.querySelector('#content');

function clearContent() {
    content.innerHTML = '';
}

loadHome();