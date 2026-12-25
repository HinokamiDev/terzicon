import { mount } from 'svelte';
import 'terzicon/terzicon.css';
import '../../shop.css';
import App from './App.svelte';

mount(App, { target: document.querySelector('#app')! });
