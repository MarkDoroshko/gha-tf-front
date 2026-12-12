import React from 'react';
import { createRoot } from 'react-dom/client';
import { count } from './count.mjs';
import './style.css';
const n: number = Number(count([{done:true},{done:false}]));
createRoot(document.getElementById('root')!).render(<main><h1>TaskFlow</h1><p>Открыто: {n}</p><a href="./version.txt">Версия</a></main>);
