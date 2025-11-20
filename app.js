const graph={A:['B','C'],B:['D'],C:['E','F'],D:['G'],E:['G'],F:[],G:[]};
const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="start" value="A" /><button id="dfs">DFS</button><button id="bfs">BFS</button>';
function dfs(start){const seen=new Set(),order=[];function go(n){if(seen.has(n)||!graph[n])return;seen.add(n);order.push(n);for(const nxt of graph[n])go(nxt);}go(start);return order;}
function bfs(start){const q=[start],seen=new Set(),order=[];while(q.length){const n=q.shift();if(seen.has(n)||!graph[n])continue;seen.add(n);order.push(n);for(const nxt of graph[n])q.push(nxt);}return order;}
ui.onclick=e=>{const s=document.getElementById('start').value.trim().toUpperCase();if(e.target.id==='dfs')out.textContent='DFS: '+dfs(s).join(' -> ');if(e.target.id==='bfs')out.textContent='BFS: '+bfs(s).join(' -> ');};out.textContent='Graph nodes: '+Object.keys(graph).join(', ');
