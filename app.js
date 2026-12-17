'use strict';
const $=id=>document.getElementById(id),P=window.Optics;
const defaults={D:700,m:135,h:.5,L:80,w:589.3,a:100};
let on=true;
function draw(){
 const {D,m,h,L,w,a}=Object.fromEntries(Object.keys(defaults).map(k=>[k,+$(k).value]));
 const lambda=w*1e-6, b=P.beta(D,h,lambda), [lo,hi]=P.bounds(D,h,m,L);
 const ideal=$('ideal').checked, motion=$('animate').checked;
 for(const [k,v] of Object.entries({D:D/10+' cm',m:m/10+' cm',h:h.toFixed(2)+' mm',L:L/10+' cm',w:w.toFixed(1)+' nm',a:a/10+' cm'})) $(k+'out').textContent=v;
 $('beta').textContent=b.toFixed(4)+' mm';$('sep').textContent=(2*h).toFixed(2)+' mm';$('overlap').textContent=lo.toFixed(2)+'–'+hi.toFixed(2)+' mm';
 const hue=w<440?270-(w-400):w<490?230-(w-440)*1.5:w<570?155-(w-490)*1.1:w<620?67-(w-570)*1.1:Math.max(0,12-(w-620)*.15);
 const color='hsl('+hue+' 100% 64%)';
 const X=x=>65+(x+a)*595/(D+a), yp=h*(D/m-1), ymax=Math.max(5,Math.min(hi*1.08,120)), scale=Math.min(45,110/Math.max(yp,h,1)), Y=y=>195-y*scale;
 const sx=X(0), ex=X(D), rx=X(m), sy=Y(h), vy=Y(-h), py=Y(yp);
 $('bench').innerHTML='<g font-family="system-ui" font-size="13" fill="#c2cedc"><path d="M35 270H690" stroke="#394654" stroke-width="5"/><rect x="43" y="145" width="25" height="54" rx="5" fill="'+(on?color:'#465263')+'"/><text x="55" y="130" text-anchor="middle">Na lamp</text><path d="M'+sx+' 65V'+(sy-4)+' M'+sx+' '+(sy+4)+'V255" stroke="#aab7c6" stroke-width="5"/><text x="'+sx+'" y="49" text-anchor="middle">Slit S</text><path d="M'+X(m-L/2)+' 195H'+X(m+L/2)+'" stroke="#67b3e6" stroke-width="6"/><text x="'+rx+'" y="211" text-anchor="middle">Mirror</text><circle cx="'+sx+'" cy="'+vy+'" r="4" fill="#aab7c6"/><text x="'+(sx+8)+'" y="'+(vy+15)+'">S′</text><path d="M'+ex+' 45V255" stroke="#aab7c6" stroke-width="8"/><text x="'+ex+'" y="30" text-anchor="middle">Eyepiece</text><text x="'+sx+'" y="290" text-anchor="middle">0 cm</text><text x="'+rx+'" y="290" text-anchor="middle">'+m/10+' cm</text><text x="'+ex+'" y="290" text-anchor="middle">'+D/10+' cm</text>'+(on?'<path d="M68 '+sy+'H'+sx+'L'+ex+' '+py+' M'+sx+' '+sy+'L'+rx+' 195L'+ex+' '+py+'" fill="none" stroke="'+color+'" stroke-width="2.4" '+(motion?'class="ray"':'')+'/><path d="M'+sx+' '+vy+'L'+rx+' 195" stroke="#aab7c6" stroke-dasharray="5 5"/><circle cx="'+rx+'" cy="195" r="4" fill="'+color+'"/><circle cx="'+ex+'" cy="'+py+'" r="4" fill="'+color+'"/>':'')+'</g>';
 const c=$('fringe'),ctx=c.getContext('2d'),points=[];
 const value=y=>on?P.intensity(D,h,y,lambda,ideal||P.overlaps(D,h,y,m,L)):0;
 for(let i=0;i<c.width;i++){const y=i/(c.width-1)*ymax,I=value(y);ctx.fillStyle='hsl('+hue+' 100% '+(I*56)+'%)';ctx.fillRect(i,0,1,c.height);points.push((45+630*i/(c.width-1)).toFixed(2)+','+(126-105*I).toFixed(2));}
 ctx.strokeStyle='#ffffff55';ctx.beginPath();ctx.moveTo(c.width/2,0);ctx.lineTo(c.width/2,c.height);ctx.stroke();
 const ticks=Array.from({length:6},(_,i)=>'<text x="'+(45+126*i)+'" y="143" text-anchor="middle">'+(ymax*i/5).toFixed(1)+'</text>').join('');
 $('graph').innerHTML='<g fill="#b4c0ce" font-size="12"><path d="M45 18V126H675" stroke="#66758a" fill="none"/><text x="28" y="25">1</text><text x="28" y="130">0</text>'+ticks+'<text x="360" y="160" text-anchor="middle">Transverse position y (mm)</text><text x="48" y="15">I / Imax</text></g><polyline points="'+points.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="1.6"/>';
 $('status').textContent=on?(ideal?'Ideal interference across the displayed field.':'Finite mirror: approximately '+((hi-lo)/b).toFixed(1)+' fringe intervals span the overlap; direct light alone outside it.'):'Lamp off — no illumination.';
}
Object.keys(defaults).forEach(k=>$(k).addEventListener('input',draw));
['ideal','animate'].forEach(k=>$(k).addEventListener('change',draw));
function power(){ $('power').textContent=on?'Lamp on':'Lamp off';$('power').setAttribute('aria-pressed',String(on));draw(); }
$('power').onclick=()=>{on=!on;power()};
$('reset').onclick=()=>{Object.entries(defaults).forEach(([k,v])=>$(k).value=v);$('ideal').checked=false;$('animate').checked=false;on=true;power()};
draw();
