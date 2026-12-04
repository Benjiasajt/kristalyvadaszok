function drawCustomCharacter(p,ci){
  const id=p.charId||'knight';
  const level=p.id===myPeerId?(classProgress[id]?.level||1):(p.charLevel||1);
  const ev=p.id===myPeerId?getEvoTier(level):(p.evoTier||0);
  const t=performance.now()/1000;
  const bob=Math.sin(t*7+(p.x||0)*0.01)*1.8;
  const step=Math.sin(t*11+(p.y||0)*0.01)*4;
  const skin=p.skin||'default';

  const palettes={
    knight:{body:'#2563eb',dark:'#1e3a8a',metal:'#cbd5e1',trim:'#38bdf8',skin:'#f1c7a5',weapon:'#e2e8f0'},
    mage:{body:'#7c3aed',dark:'#3b0764',metal:'#c4b5fd',trim:'#e879f9',skin:'#f1c7a5',weapon:'#a78bfa'},
    archer:{body:'#15803d',dark:'#14532d',metal:'#a3e635',trim:'#4ade80',skin:'#e8b98f',weapon:'#a16207'},
    shadow:{body:'#312e81',dark:'#111827',metal:'#64748b',trim:'#fb7185',skin:'#d6a889',weapon:'#e2e8f0'},
    paladin:{body:'#ca8a04',dark:'#713f12',metal:'#fef3c7',trim:'#facc15',skin:'#f1c7a5',weapon:'#fde68a'},
    pyro:{body:'#c2410c',dark:'#7c2d12',metal:'#fed7aa',trim:'#fb923c',skin:'#e8b98f',weapon:'#f97316'},
    ranger:{body:'#4d7c0f',dark:'#365314',metal:'#d9f99d',trim:'#a3e635',skin:'#e8b98f',weapon:'#854d0e'},
    ninja:{body:'#1e293b',dark:'#020617',metal:'#818cf8',trim:'#6366f1',skin:'#d6a889',weapon:'#c7d2fe'},
    necro:{body:'#581c87',dark:'#2e1065',metal:'#c4b5fd',trim:'#a78bfa',skin:'#d6a889',weapon:'#d8b4fe'},
    dragon:{body:'#991b1b',dark:'#450a0a',metal:'#fca5a5',trim:'#f43f5e',skin:'#e8b98f',weapon:'#fbbf24'}
  };

  const c=palettes[id]||palettes.knight;

  const round=(x,y,w,h,r,fill,stroke)=>{
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fillStyle=fill;
    ctx.fill();
    if(stroke){
      ctx.strokeStyle=stroke;
      ctx.lineWidth=2;
      ctx.stroke();
    }
  };

  ctx.save();
  ctx.globalAlpha=.28;
  ctx.fillStyle='#020617';
  ctx.beginPath();
  ctx.ellipse(0,20,22,9,0,0,Math.PI*2);
  ctx.fill();
  ctx.globalAlpha=1;

  if(ev>0||p.isDashing||skin!=='default'){
    const aura=skin==='gold'?'#fbbf24':
      skin==='ice'?'#7dd3fc':
      skin==='lava'?'#f97316':
      skin==='galaxy'?'#a78bfa':
      skin==='neon'?'#4ade80':
      skin==='angel'?'#fef9c3':c.trim;

    ctx.save();
    ctx.globalAlpha=.2+.08*Math.sin(t*5);
    ctx.fillStyle=aura;
    ctx.beginPath();
    ctx.ellipse(0,0,29+ev*3,24+ev*2,0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  if(p.isDashing){
    ctx.strokeStyle='rgba(255,255,255,.7)';
    ctx.lineWidth=3;
    ctx.beginPath();
    ctx.ellipse(-18,0,27,13,0,0,Math.PI*2);
    ctx.stroke();
  }

  ctx.translate(0,bob);
  ctx.rotate(typeof p.facing==='number'?p.facing:0);

  if(['knight','paladin','necro','dragon','shadow','ninja'].includes(id)){
    ctx.fillStyle=id==='paladin'?'#fef3c7':
      id==='dragon'?'#7f1d1d':
      id==='necro'?'#3b0764':
      id==='ninja'?'#020617':
      id==='shadow'?'#111827':'#1e40af';

    ctx.beginPath();
    ctx.moveTo(-10,-8);
    ctx.lineTo(-27,-13-step*.15);
    ctx.lineTo(-31,0);
    ctx.lineTo(-25,15+step*.15);
    ctx.lineTo(-9,9);
    ctx.closePath();
    ctx.fill();
  }

  round(-10,-11+step*.35,9,12,3,c.dark,'#0f172a');
  round(-10,1-step*.35,9,12,3,c.body,'#0f172a');
  round(-12,-12+step*.35,12,5,2,'#0f172a');
  round(-12,7-step*.35,12,5,2,'#0f172a');

  round(-9,-16,19,32,6,c.body,'#0f172a');
  round(-7,-13,15,7,3,c.trim);
  round(-7,6,15,5,2,c.dark);

  round(-15,-12+step*.25,7,18,3,c.body,'#0f172a');
  round(8,-12-step*.25,7,18,3,c.body,'#0f172a');

  if(id==='knight'||id==='paladin'||id==='dragon'){
    round(-5,-5,12,13,3,c.metal,c.dark);
    ctx.fillStyle=c.trim;
    ctx.beginPath();
    ctx.moveTo(1,-3);
    ctx.lineTo(5,2);
    ctx.lineTo(1,7);
    ctx.lineTo(-3,2);
    ctx.closePath();
    ctx.fill();

    if(id==='paladin'){
      ctx.fillStyle='#fff7cc';
      ctx.beginPath();
      ctx.arc(1,-17,7,Math.PI,Math.PI*2);
      ctx.fill();
      ctx.fillRect(-6,-18,14,4);
    }

    if(id==='dragon'){
      ctx.fillStyle='#7f1d1d';
      ctx.beginPath();
      ctx.moveTo(-7,-15);
      ctx.lineTo(-16,-25);
      ctx.lineTo(-4,-21);
      ctx.moveTo(7,-15);
      ctx.lineTo(16,-25);
      ctx.lineTo(4,-21);
      ctx.fill();
    }
  }else if(id==='mage'||id==='pyro'||id==='necro'){
    ctx.fillStyle=c.trim;
    ctx.beginPath();
    ctx.arc(1,0,5,0,Math.PI*2);
    ctx.fill();

    ctx.fillStyle='#fff';
    ctx.beginPath();
    ctx.arc(-1,-2,1.5,0,Math.PI*2);
    ctx.fill();

    if(id==='mage'||id==='necro'){
      ctx.fillStyle=c.dark;
      ctx.beginPath();
      ctx.moveTo(-11,-15);
      ctx.lineTo(1,-34);
      ctx.lineTo(13,-15);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle=c.trim;
      ctx.fillRect(-11,-17,24,4);
    }

    if(id==='pyro'){
      ctx.fillStyle='#fbbf24';
      ctx.beginPath();
      ctx.moveTo(-7,-16);
      ctx.quadraticCurveTo(-17,-29,-4,-34);
      ctx.quadraticCurveTo(-3,-25,4,-32);
      ctx.quadraticCurveTo(15,-19,7,-15);
      ctx.fill();
    }
  }else if(id==='archer'||id==='ranger'){
    round(-5,-5,12,12,2,c.dark,c.trim);
    ctx.strokeStyle=c.metal;
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(-1,-3);
    ctx.lineTo(4,5);
    ctx.stroke();

    if(id==='ranger'){
      ctx.fillStyle='#365314';
      ctx.beginPath();
      ctx.moveTo(-10,-15);
      ctx.lineTo(-2,-27);
      ctx.lineTo(7,-15);
      ctx.closePath();
      ctx.fill();
    }
  }else{
    round(-5,-5,12,12,3,c.dark,c.trim);
    if(id==='ninja'){
      ctx.fillStyle=c.trim;
      ctx.fillRect(-10,-7,22,4);
    }
  }

  round(-8,-27,18,16,5,c.skin,'#0f172a');

  if(id==='knight'||id==='paladin'||id==='dragon'){
    round(-10,-29,22,9,4,c.metal,c.dark);
    round(-9,-23,20,5,2,c.dark);
    ctx.fillStyle=id==='dragon'?'#fca5a5':'#e0f2fe';
    ctx.fillRect(1,-22,5,2);

    if(id==='dragon'){
      ctx.fillStyle='#991b1b';
      ctx.beginPath();
      ctx.moveTo(-8,-28);
      ctx.lineTo(-17,-38);
      ctx.lineTo(-5,-34);
      ctx.moveTo(9,-28);
      ctx.lineTo(18,-38);
      ctx.lineTo(6,-34);
      ctx.fill();
    }
  }else if(id==='mage'||id==='necro'){
    ctx.fillStyle=c.dark;
    ctx.beginPath();
    ctx.moveTo(-11,-27);
    ctx.lineTo(1,-45);
    ctx.lineTo(13,-27);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle=c.trim;
    ctx.fillRect(-12,-29,26,4);
  }else if(id==='pyro'){
    ctx.fillStyle='#f97316';
    ctx.beginPath();
    ctx.moveTo(-9,-26);
    ctx.quadraticCurveTo(-18,-40,-4,-43);
    ctx.quadraticCurveTo(-1,-35,7,-44);
    ctx.quadraticCurveTo(18,-33,9,-26);
    ctx.fill();
  }else if(id==='archer'||id==='ranger'){
    ctx.fillStyle=c.dark;
    ctx.beginPath();
    ctx.moveTo(-10,-26);
    ctx.lineTo(-3,-37);
    ctx.lineTo(10,-26);
    ctx.closePath();
    ctx.fill();
    round(-11,-28,24,4,2,c.trim);
  }else{
    round(-10,-28,22,7,3,c.dark,c.trim);
    round(-9,-23,20,4,2,c.trim);
  }

  ctx.fillStyle='#0f172a';
  ctx.fillRect(2,-22,2.5,2.5);
  ctx.fillRect(8,-22,2.5,2.5);

  if(id==='ninja'||id==='shadow'){
    ctx.fillStyle='#fff';
    ctx.fillRect(0,-23,12,3);
    ctx.fillStyle=c.trim;
    ctx.fillRect(4,-23,3,2);
  }

  ctx.save();
  ctx.translate(14,1);
  ctx.rotate(-.18+Math.sin(t*5)*.035);

  if(id==='knight'||id==='paladin'||id==='dragon'){
    round(0,-2,5,22,2,'#78350f','#451a03');
    ctx.fillStyle=c.weapon;
    ctx.beginPath();
    ctx.moveTo(2,-31);
    ctx.lineTo(9,-5);
    ctx.lineTo(2,1);
    ctx.lineTo(-3,-5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle=c.trim;
    ctx.lineWidth=2;
    ctx.stroke();
    round(-4,-5,13,4,2,c.trim);
  }else if(id==='mage'||id==='pyro'||id==='necro'){
    round(0,-17,4,34,2,'#78350f','#451a03');
    ctx.fillStyle=c.trim;
    ctx.shadowColor=c.trim;
    ctx.shadowBlur=12;
    ctx.beginPath();
    ctx.arc(2,-21,id==='necro'?7:6,0,Math.PI*2);
    ctx.fill();
    ctx.shadowBlur=0;
  }else if(id==='archer'||id==='ranger'){
    ctx.strokeStyle=c.weapon;
    ctx.lineWidth=3;
    ctx.beginPath();
    ctx.arc(2,0,17,-1.15,1.15);
    ctx.stroke();
    ctx.strokeStyle='#fef3c7';
    ctx.lineWidth=1;
    ctx.beginPath();
    ctx.moveTo(9,-15);
    ctx.lineTo(9,15);
    ctx.stroke();
  }else{
    ctx.fillStyle=c.weapon;
    ctx.beginPath();
    ctx.moveTo(-2,-4);
    ctx.lineTo(17,-12);
    ctx.lineTo(12,0);
    ctx.lineTo(17,12);
    ctx.lineTo(-2,4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle=c.trim;
    ctx.lineWidth=2;
    ctx.stroke();
  }

  ctx.restore();

  if(ev>=1){
    ctx.strokeStyle=ev>=3?'#facc15':c.trim;
    ctx.lineWidth=2+ev;
    ctx.beginPath();
    ctx.arc(0,-4,25+ev*2,Math.PI*1.05,Math.PI*1.95);
    ctx.stroke();
  }

  if(ev>=2){
    ctx.fillStyle=ev>=3?'#facc15':c.trim;
    ctx.beginPath();
    ctx.moveTo(-7,-27);
    ctx.lineTo(-17,-40);
    ctx.lineTo(-2,-34);
    ctx.moveTo(8,-27);
    ctx.lineTo(18,-40);
    ctx.lineTo(3,-34);
    ctx.fill();
  }

  if(skin==='gold'||skin==='rainbow'){
    ctx.fillStyle='#fbbf24';
    ctx.beginPath();
    ctx.moveTo(-7,-30);
    ctx.lineTo(-3,-38);
    ctx.lineTo(1,-31);
    ctx.lineTo(5,-38);
    ctx.lineTo(10,-30);
    ctx.closePath();
    ctx.fill();
  }

  if(skin==='ice'||skin==='angel'){
    ctx.strokeStyle=skin==='ice'?'#bae6fd':'#fef9c3';
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.arc(1,-18,17,Math.PI,Math.PI*2);
    ctx.stroke();
  }

  if(skin==='lava'||skin==='devil'){
    ctx.fillStyle='#ef4444';
    ctx.beginPath();
    ctx.moveTo(-7,-28);
    ctx.lineTo(-14,-39);
    ctx.lineTo(-2,-34);
    ctx.moveTo(7,-28);
    ctx.lineTo(15,-39);
    ctx.lineTo(3,-34);
    ctx.fill();
  }

  if(skin==='pirate'){
    ctx.fillStyle='#111827';
    ctx.fillRect(-11,-31,24,5);
    ctx.fillRect(-6,-36,14,5);
  }

  ctx.restore();
}
