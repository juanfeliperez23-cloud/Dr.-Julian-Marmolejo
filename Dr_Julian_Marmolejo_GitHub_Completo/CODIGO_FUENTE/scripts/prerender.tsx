import React from 'react';
import {renderToString} from 'react-dom/server';
import {readFileSync,writeFileSync} from 'node:fs';
import Home from '../app/page';
const path='dist/index.html';
const html=readFileSync(path,'utf8');
const content=renderToString(<Home/>);
writeFileSync(path,html.replace('<div id="root"></div>',`<div id="root">${content}</div>`));
console.log('HTML inicial generado con contenido visible e indexable.');
