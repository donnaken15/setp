import {'createInterface' as cRL} from 'readline';
export var prompt = (q,stdin=process.stdin,stdout=process.stdout,terminal=false)=>(new Promise(r=>{
	var il; (il = cRL({input: stdin, output: stdout, terminal: terminal})).question(q,i=>{il.close();r(i);});
}));