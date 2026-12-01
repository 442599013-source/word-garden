// Content-proportional columns for existing preposition grids and grammar tables.
(()=>{'use strict';
 const selector='.a1-preposition-grid,table.l5-formula';
 const ctx=document.createElement('canvas').getContext('2d');if(!ctx)return;
 const observed=new WeakSet();let pending=false;
 const observer=window.ResizeObserver?new ResizeObserver(schedule):null;
 function measure(el){const s=getComputedStyle(el);ctx.font=[s.fontStyle,s.fontWeight,s.fontSize,s.fontFamily].join(' ');const n=k=>parseFloat(s[k])||0;return Math.ceil(ctx.measureText(el.textContent.trim()).width+n('paddingLeft')+n('paddingRight')+n('borderLeftWidth')+n('borderRightWidth')+2);}
 function size(grid){
  if(!observed.has(grid)){observed.add(grid);observer?.observe(grid);}
  if(!grid.clientWidth)return;
  const table=grid.tagName==='TABLE',rows=table?[...grid.rows].map(r=>[...r.cells]):null;
  const cells=table?rows.flat():[...grid.children].filter(el=>el.tagName==='STRONG'||el.tagName==='SPAN');
  const count=table?(rows[0]?.length||0):3;if(!count||!cells.length)return;
  const widths=Array(count).fill(1);cells.forEach((el,i)=>{const j=table?el.cellIndex:i%count;widths[j]=Math.max(widths[j],measure(el));});
  const gap=table?0:(parseFloat(getComputedStyle(grid).columnGap)||0),available=Math.max(count,grid.clientWidth-gap*(count-1));
  const sum=widths.reduce((a,b)=>a+b,0),extra=Math.max(0,available-sum)/count;
  const allocated=widths.map(w=>sum<=available?w+extra:available*w/sum);
  if(table){
   // Let native auto-layout retain minimum widths and wrap balanced semantic labels.
   const first=rows[0];first.forEach((cell,i)=>{const v=(allocated[i]/available*100).toFixed(2)+'%';if(cell.style.width!==v)cell.style.width=v;});
  }else{const value=allocated.map(w=>'minmax(0,'+w.toFixed(2)+'fr)').join(' ');if(grid.style.getPropertyValue('--wm-readable-columns')!==value)grid.style.setProperty('--wm-readable-columns',value);}
 }
 function run(){pending=false;document.querySelectorAll(selector).forEach(size);}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(run);}}
 new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['open','hidden']});
 window.addEventListener('resize',schedule);document.fonts?.ready.then(schedule);schedule();
})();
