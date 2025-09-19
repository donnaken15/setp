import {prompt} from './main.js';
prompt("What is your name? >").then(n=>{
	console.log("Hello,",String(n)+"!");
	process.exit(0);
});