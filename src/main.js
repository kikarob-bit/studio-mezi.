import Splitting from 'splitting';
import 'splitting/dist/splitting.css';
import './styles/main.css';
import { createApp } from './components/App.js';
import { initMotion } from './scripts/motion.js';

document.querySelector('#app').innerHTML = createApp();

Splitting();
initMotion();
