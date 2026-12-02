const canvas=document.getElementById('card'),ctx=canvas.getContext('2d');
let kind='pessoal';
const $=id=>document.getElementById(id);
['guest','church','address','time','customTime'].forEach(id=>$(id).addEventListener('input',draw));
$('time').addEventListener('change',()=>{$('customWrap').classList.toggle('hidden',$('time').value!=='Outro horário');draw()});
document.querySelectorAll('.type').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.type').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected');kind=btn.dataset.type;
 $('guestLabel').textContent=kind==='autoridade'?'Nome da autoridade (com tratamento, se desejar)':'Nome do convidado';
 $('guest').placeholder=kind==='autoridade'?'Ex.: Exmo. Sr. João da Silva':'Ex.: Família Souza';
 $('hint').textContent=kind==='autoridade'?'Você pode incluir o tratamento, como Exmo. Sr. ou Sra.':'Pode ser o nome de uma pessoa ou de uma família.';draw();
}));
function val(id,fallback){return $(id).value.trim()||fallback}
function timeValue(){let t=$('time').value;return t==='Outro horário'?($('customTime').value||'A combinar').replace(':','h'):t}
function wrapped(text,x,y,maxWidth,lineHeight,font,color,maxLines=3){
 ctx.font=font;ctx.fillStyle=color;ctx.textAlign='center';let words=text.split(/\s+/),lines=[],line='';
 for(const word of words){let test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}
 if(line)lines.push(line);lines.slice(0,maxLines).forEach((s,i)=>ctx.fillText(s,x,y+i*lineHeight));
}
function draw(){
 const W=canvas.width,H=canvas.height,guest=val('guest',kind==='autoridade'?'Nome da autoridade':'Nome do convidado');
 const church=val('church','Igreja Cristã Maranata'),address=val('address','Endereço da igreja');
 ctx.clearRect(0,0,W,H);
 let bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#172d49');bg.addColorStop(.52,'#243f60');bg.addColorStop(1,'#132840');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 let glow=ctx.createRadialGradient(W/2,H/2,30,W/2,H/2,650);glow.addColorStop(0,'#ffffff13');glow.addColorStop(1,'#ffffff00');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='#c7ad79';ctx.lineWidth=3;ctx.strokeRect(34,34,W-68,H-68);ctx.lineWidth=1.5;ctx.strokeStyle='#dcc69788';ctx.strokeRect(51,51,W-102,H-102);
 ctx.strokeStyle='#c7ad79';ctx.lineWidth=2;[[75,75,1,1],[W-75,75,-1,1],[75,H-75,1,-1],[W-75,H-75,-1,-1]].forEach(([x,y,sx,sy])=>{ctx.beginPath();ctx.moveTo(x,y+sy*52);ctx.lineTo(x,y);ctx.lineTo(x+sx*52,y);ctx.stroke()});
 ctx.textAlign='center';ctx.fillStyle='#d8c08f';ctx.font='36px Georgia';ctx.fillText('✧',W/2,170);
 ctx.fillStyle='#e3d4b5';ctx.font='18px Arial';ctx.fillText('UM CONVITE ESPECIAL',W/2,245);
 ctx.fillStyle='#fffaf0';ctx.font='italic 34px Georgia';ctx.fillText(kind==='autoridade'?'Temos a honra de convidar':'Você e sua família são nossos convidados',W/2,350,W-150);
 wrapped(guest,W/2,445,W-150,66,'bold 52px Georgia','#e7d2a2',2);
 ctx.strokeStyle='#c7ad79';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(300,535);ctx.lineTo(600,535);ctx.stroke();
 ctx.fillStyle='#f7f2e8';ctx.font='30px Georgia';ctx.fillText('Será uma alegria receber você',W/2,640);
 ctx.font='bold 58px Georgia';ctx.fillStyle='#e7d2a2';ctx.fillText('no culto',W/2,725);
 ctx.fillStyle='#f7f2e8';ctx.font='26px Arial';ctx.fillText('Horário: '+timeValue(),W/2,820);
 wrapped(church,W/2,925,W-170,42,'bold 31px Arial','#fffaf0',2);
 wrapped(address,W/2,1015,W-190,34,'23px Arial','#e3d9c7',3);
 ctx.fillStyle='#d8c08f';ctx.font='30px Georgia';ctx.fillText('✧   ✦   ✧',W/2,1125);
}
$('download').addEventListener('click',()=>{draw();const a=document.createElement('a');a.download='convite-culto-maranata.png';a.href=canvas.toDataURL('image/png');a.click()});
draw();
