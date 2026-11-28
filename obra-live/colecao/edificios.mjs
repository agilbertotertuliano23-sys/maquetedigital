import {kit} from './pecas.mjs';

export function buildings(b,p){
 const {id,w,d,n,h}=p;
 const {box,bar,slab,pole,grid,screen,item,bed,kitchen,bath,terrace,apartmentUnit,steps}=kit(b);
 const deck=(x,y,z,W,D)=>slab(x,y,z,W,D,2,'hfIpe',120);
 const top=n*h;
 slab(0,-450,0,w,d,0,'radier',450);

 if(id==='dort'){
  const cols=12,W=w/cols,D=Math.round(d*.64);
  const zCurve=i=>Math.round(Math.sin(i/(cols-1)*Math.PI)*5200-3100);
  // Pátio e paisagismo sinuoso no térreo
  slab(0,0,d*.28,w*.88,d*.36,0,'hfPiso',60);
  slab(0,0,-d*.34,w*.76,d*.24,0,'grama',50);
  for(const i of [-4,-2,2,4]){
   const px=i*5800,pz=d*.32+(i%2)*900;
   box('canteiro',5,'Canteiro do pátio sinuoso',px,60,pz,3600,480,1450);
   item('hfPalmeira',px-900,520,pz,i*25,.95);
   item('hfSamambaia',px+950,480,pz,i*40,.9);
   box('banco',5,'Banco do pátio coletivo',px,60,pz-1250,2100,450,520);
  }
  // Passagem pública abobadada no térreo (vãos centrais i=5 e i=6)
  const zArch=zCurve(5.5);
  slab(0,0,zArch,W*2+400,D+1600,0,'hfPiso',80);
  box('arco',2,'Passagem abobadada do térreo',0,80,zArch,Math.round(W*2),h-80,D,{color:'#d8c6b0'});
  for(let j=0;j<n;j++){
   const y=j*h;
   for(let i=0;i<cols;i++){
    if(!j&&(i===5||i===6))continue;
    const isModel=j===1&&(i===3||i===4);
    const shift=((i+j)%2)*1550;
    const x=Math.round(((i+.5)/cols-.5)*w);
    const z=isModel?zCurve(3.5)+775:zCurve(i)+shift;
    slab(x,y,z,W,D,2,'laje',200);
    slab(x,y+200,z,W-220,D-220,2,'hfCarvalho',35);
    // Fachada sul envidraçada com montantes de madeira e brises
    screen(x,y+235,z+D/2-30,W-280,h-320,20,{mat:'vidro',label:'Caixilho piso-teto'});
    for(const m of [-1,0,1])box('montante',3,'Montante de fachada',x+m*Math.round(W*.32),y+235,z+D/2-25,70,h-320,110);
    // Fachada norte com revestimento em réguas de cedro e janela corrida
    screen(x,y+235,z-D/2+55,W,920,110,{mat:'hfCedro',label:'Peitoril em cedro'});
    screen(x,y+1155,z-D/2+45,W-480,h-1460,20,{mat:'vidro',label:'Janela norte'});
    screen(x,y+h-305,z-D/2+55,W,305,110,{mat:'hfCedro',label:'Verga em cedro'});
    // Empenas laterais do módulo em xadrez (abre entre i=3 e i=4 no pavimento da unidade modelo)
    for(const s of [-1,1]){
     if(isModel&&((i===3&&s===1)||(i===4&&s===-1)))continue;
     screen(x+s*(W-110)/2,y+200,z,D,h-200,110,{mat:'hfCedro',angle:90,label:'Empena modular de madeira'});
    }
    // Pequeno terraço nos módulos recuados do tabuleiro
    if(!isModel&&(i+j)%2===0){
     deck(x,y+80,z+D/2+680,W-160,1360);
     box('guarda',3,'Guarda-corpo da sacada',x,y+1050,z+D/2+1310,W-160,70,70);
    }
    if(j===n-1){
     slab(x,y+h,z,W+120,D+120,4,'laje',180);
     deck(x,y+h+180,z,W-200,D-200);
    }
   }
  }
  // Unidade modelo completa no 2º pavimento (j=1, módulos i=3..4 unificados)
  const xm=Math.round(((3.5+.5)/cols-.5)*w),zm=zCurve(3.5)+775;
  apartmentUnit(xm,h+235,zm,Math.round(W*1.86),D-900);
  // Unidades adicionais mobiliadas no térreo e 2º andar (sem hfSofa para preservar o foco de interiorView)
  const x0=Math.round(((1+.5)/cols-.5)*w),z0=zCurve(1)+1550;
  bed(x0,235,z0-1600,W-900,5200,true);
  kitchen(x0,235,z0+2800,W-1100,3200,false);
  const x9=Math.round(((9+.5)/cols-.5)*w),z9=zCurve(9)+1550;
  bed(x9,235,z9-1600,W-900,5200,false);
  kitchen(x9,235,z9+2800,W-1100,3200,false);
  // Os montantes fecham o perímetro das sacadas sem interromper o ritmo dos módulos.
  for(let k=0;k<n;k++)for(let i=0;i<cols;i++){
   if((i+k)%2||(!k&&(i===5||i===6))||(k===1&&(i===3||i===4)))continue;
   const x=((i+.5)/cols-.5)*w,z=zCurve(i)+D/2;
   for(const s of [-1,1]){
    const px=x+s*(W/2-115);
    box('guarda',3,'Retorno lateral da sacada',px,k*h+1050,z+655,60,65,1310);
    box('poste',3,'Poste de canto da sacada',px,k*h+200,z+1305,55,850,55);
   }
   for(let j=-3;j<=3;j++)box('poste',3,'Barrote vertical da sacada',x+j*W/8,k*h+200,z+1305,32,850,32);
  }
  return;
 }

 if(id==='borda'){
  const thick=6200,atriumW=w-2*thick,atriumD=d-2*thick,gal=1450;
  // Pátio central no térreo com piso, floreiras, árvores e áreas comunitárias
  slab(0,0,0,atriumW,atriumD,0,'hfPiso',90);
  for(const s of [-1,1]){
   box('canteiro',5,'Floreira do átrio central',s*3800,90,0,3400,480,1800);
   item('hfPalmeira',s*3800-700,520,0,s*20,.92);
   item('hfSamambaia',s*3800+750,480,0,-s*35,.88);
   box('banco',5,'Banco de convivência do átrio',s*3800,90,s*1650,2200,450,520);
  }
  // Térreo comunitário: cozinha coletiva, refeitório cooperativo e lavanderia compartilhada (sem hfSofa)
  kitchen(-w*.18,205,-(d-thick)/2,6200,4400,true);
  for(const dx of [3200,7200]){
   item('hfMesa',dx,205,-(d-thick)/2,0,1);
   for(const s of [-1,1])for(const ox of [-520,520])item('hfCadeira',dx+ox,205,-(d-thick)/2+s*780,s>0?180:0,.9);
  }
  for(let m=0;m<3;m++)item('hfLavadora',-(w-thick)/2-800,205,-1800+m*1800,90,.92);

  for(let k=0;k<n;k++){
   const y=k*h;
   for(const s of [-1,1]){
    // Lajes de CLT (hfCereja) nas 4 alas
    slab(0,y,s*(d-thick)/2,w,thick,2,'hfCereja',170);
    slab(s*(w-thick)/2,y,0,thick,atriumD,2,'hfCereja',170);
    // Fachadas norte/sul em painéis de CLT/cedro, esquadrias e venezianas bioclimáticas
    for(let i=0;i<6;i++){
     const fx=(i-2.5)*w/6,bw=w/6-160;
     const isModelWindow=k===1&&s===1&&(i>=1&&i<=4);
     screen(fx,y+170,s*d/2,bw,h-220,95,{mat:isModelWindow?'vidro':(i+k)%2?'hfCedro':'vidro'});
     if(!isModelWindow&&(i+k)%2===0)box('veneziana',3,'Gelosia bioclimática',fx,y+520,s*(d/2+55),Math.round(bw*.48),h-950,65);
    }
    // Fachadas leste/oeste
    for(let i=0;i<4;i++){
     const fz=(i-1.5)*d/4,bd=d/4-140;
     screen(s*w/2,y+170,fz,bd,h-220,95,{angle:90,mat:(i+k)%2?'vidro':'hfCedro'});
    }
    // Passarelas/galerias internas de madeira ao redor das 4 faces do átrio
    deck(0,y+50,s*(atriumD/2-gal/2),atriumW,gal);
    deck(s*(atriumW/2-gal/2),y+50,0,gal,atriumD-2*gal);
    box('guarda',3,'Guarda-corpo da galeria norte-sul',0,y+1100,s*(atriumD/2-gal),atriumW-2*gal,75,75);
    box('guarda',3,'Guarda-corpo da galeria leste-oeste',s*(atriumW/2-gal),y+1100,0,75,75,atriumD-2*gal);
    for(let p=-2;p<=2;p++){
     box('poste',3,'Montante do guarda-corpo',p*3200,y+170,s*(atriumD/2-gal),65,960,65);
    }
   }
   // Pórticos de madeira lamelada colada (CLT) no átrio e perímetro
   grid(0,y,0,atriumW-160,atriumD-160,h,4,'pilarMad');
   grid(0,y,0,w-380,d-380,h,6,'pilarMad');
   if(k<n-1){
    const dir=k%2?1:-1;
    bar('vigaMad',2,'Escada de madeira do átrio',[-dir*2600,y+170,-atriumD/2+gal+350],[dir*2600,y+h+170,-atriumD/2+gal+350],220,980);
   }
  }
  // Cobertura translúcida bioclimática (estufa/lanternim) sobre o átrio central
  for(let i=-2;i<=2;i++){
   bar('aco',4,'Treliça do lanternim',[i*3800,top,-atriumD/2],[i*3800,top+1400,0],140,90);
   bar('aco',4,'Treliça do lanternim',[i*3800,top+1400,0],[i*3800,top,atriumD/2],140,90);
  }
  for(const s of [-1,1]){
   box('vidroT',4,'Claraboia bioclimática do átrio',0,top+680,s*atriumD/4,atriumW+400,45,Math.round(Math.hypot(atriumD/2,1400)),{rx:s*Math.atan2(1400,atriumD/2)*180/Math.PI});
   screen(0,top,s*atriumD/2,atriumW,680,40,{mat:'policarb',label:'Lanternim de ventilação'});
  }
  // Apartamento modelo completo no 1º pavimento residencial (k=1, ala sul)
  apartmentUnit(-1200,h+205,(d-thick)/2,11400,5600);
  bed(7800,h+205,(d-thick)/2,4600,5100,false);
  return;
 }

 if(id==='nemausus'){
  const pilot=3200,D=Math.round(d*.28),hullW=w-6400;
  // Passeio arborizado entre os dois blocos-navio sobre pilotis
  slab(0,0,0,w*.92,d*.26,0,'hfPiso',70);
  for(let i=-3;i<=3;i++){
   const px=i*11200;
   box('canteiro',5,'Canteiro linear sob pilotis',px,70,0,3800,460,1600);
   item('hfPalmeira',px-950,490,0,i*30,.95);
   item('hfSamambaia',px+950,450,0,-i*25,.88);
   if(i%2===0)box('banco',5,'Banco da alameda central',px,70,2100,2200,450,520);
  }
  for(const s of [-1,1]){
   const z=Math.round(s*d*.29);
   // Pilotis de concreto e vigas de transição liberando o térreo
   grid(0,0,z,hullW-2400,D-1400,pilot,14,'pilar');
   for(const side of [-1,1])box('viga',1,'Viga longitudinal dos pilotis',0,pilot-550,z+side*(D/2-750),hullW,550,380);

   for(let k=0;k<n;k++){
    const y=pilot+k*h,isModelHull=s===1&&k===0;
    slab(0,y,z,hullW,D,2,'laje',200);
    // Proas afiladas de navio nas duas extremidades de cada bloco
    for(const end of [-1,1]){
     const prowX=end*(hullW/2+1500);
     slab(prowX,y,z,3000,Math.round(D*.62),2,'laje',200);
     for(const side of [-1,1]){
      bar('hfAluminio',3,'Proa carenada de alumínio',[end*hullW/2,y+h/2,z+side*D/2],[end*(hullW/2+3100),y+h/2,z+side*D*.12],h-200,110);
     }
     // Escadas metálicas externas nas proas
     bar('aco',2,'Escada metálica externa da proa',[end*(hullW/2+900),y,z-s*D*.22],[end*(hullW/2+2900),y+h,z-s*D*.22],180,1150);
     box('patamar',2,'Patamar metálico da proa',end*(hullW/2+2950),y+h-120,z,1400,120,2400);
    }
    // Fachada industrial em chapas de alumínio escovado (face da galeria de acesso)
    const bays=15,bayW=hullW/bays;
    for(let i=0;i<bays;i++){
     const bx=(i-(bays-1)/2)*bayW;
     const openModel=isModelHull&&i>=4&&i<=7;
     screen(bx,y+200,z-s*D/2,bayW-90,h-200,80,{mat:openModel?'vidro':'hfAluminio',label:'Painel industrial de alumínio'});
     if(!openModel){
      box('janela',3,'Escotilha horizontal',bx,y+1250,z-s*(D/2+45),Math.round(bayW*.56),920,80);
     }
     // Fachada oposta com portas-garagem basculantes envidraçadas abrindo para o terraço
     screen(bx,y+220,z+s*D/2,bayW-140,h-320,32,{mat:'vidro',label:'Porta basculante envidraçada'});
     box('montante',3,'Guia vertical de porta basculante',bx+bayW/2-70,y+200,z+s*D/2,70,h-220,120);
     box('travessa',3,'Trilho superior industrial',bx,y+h-160,z+s*(D/2+60),bayW-100,90,110);
    }
    // Largas galerias de acesso em balanço e varandas contínuas
    deck(0,y+40,z-s*(D/2+1150),hullW,2300);
    box('guarda',3,'Guarda-corpo tubular da galeria',0,y+1100,z-s*(D/2+2240),hullW,75,75);
    deck(0,y+40,z+s*(D/2+850),hullW,1700);
    box('guarda',3,'Guarda-corpo da varanda contínua',0,y+1100,z+s*(D/2+1650),hullW,75,75);
    for(let m=-7;m<=7;m++){
     box('poste',3,'Montante tubular',m*5600,y+160,z-s*(D/2+2240),60,960,60);
     box('poste',3,'Montante da varanda',m*5600,y+160,z+s*(D/2+1650),60,960,60);
    }
    // Escadas externas intermediárias junto às galerias
    bar('aco',2,'Escada externa de galeria',[-hullW*.28,y,z-s*(D/2+1700)],[-hullW*.28+4600,y+h,z-s*(D/2+1700)],180,1150);

    if(k===n-1){
     slab(0,y+h,z,hullW+800,D+1200,4,'telha',140);
     box('hfAluminio',4,'Ático técnico revestido em alumínio',0,y+h+140,z,Math.round(hullW*.82),950,Math.round(D*.54));
    }
   }
  }
  // Apartamento loft modelo completo no casco sul (s=1, k=0)
  apartmentUnit(-w*.11,pilot+235,Math.round(d*.29),13200,10400);
  // Unidades adjacentes no mesmo casco (sem hfSofa)
  bed(w*.16,pilot+235,Math.round(d*.29)-1200,6400,7200,true);
  kitchen(w*.26,pilot+235,Math.round(d*.29)+1400,5200,4200,true);
  return;
 }

 if(id==='grandparc'){
  const zCore=-2100,dCore=13600,zWG=6750,dWG=4100,zBalc=9250,dBalc=900,bays=16,bayW=w/bays;
  // Paisagismo de base junto à extensão pré-fabricada
  for(const s of [-1,1]){
   box('canteiro',5,'Jardim de base',s*w*.28,0,d/2+1600,12000,460,1800);
   item('hfPalmeira',s*w*.28-2400,480,d/2+1600,s*15,1);
   item('hfSamambaia',s*w*.28+2400,450,d/2+1600,-s*25,.9);
  }
  // Grelha autoportante de pilares pré-fabricados para os jardins de inverno (frente sul)
  for(let i=0;i<=bays;i++){
   const px=(i-bays/2)*bayW;
   pole(px,0,zCore+dCore/2+150,360,top,'pilar');
   pole(px,0,zWG+dWG/2,360,top,'pilar');
  }
  // Torre vertical de circulação na fachada norte
  box('hfConcreto',2,'Núcleo vertical norte',0,0,zCore-dCore/2-1100,7600,top+1600,2200);

  for(let k=0;k<n;k++){
   const y=k*h;
   // Laje existente reabilitada + nova laje pré-fabricada do jardim de inverno + balcão externo
   slab(0,y,zCore,w,dCore,2,'laje',200);
   slab(0,y+20,zWG,w,dWG,2,'hfPorcelanato',180);
   deck(0,y+40,zBalc,w,dBalc);
   box('guarda',3,'Guarda-corpo contínuo da varanda',0,y+1080,zBalc+dBalc/2-40,w,75,70);

   for(let i=0;i<bays;i++){
    const x=(i-(bays-1)/2)*bayW;
    // Fachada norte existente com peitoris de concreto/estuque e janelas
    if(Math.abs(x)>4200){
     screen(x,y+200,zCore-dCore/2,bayW-120,900,150,{mat:'hfEstuque',label:'Peitoril fachada norte'});
     screen(x,y+1100,zCore-dCore/2,bayW-360,h-1320,22,{mat:'vidro',label:'Janela norte'});
    }
    // Antiga fachada sul substituída por portas de correr de vidro piso-teto abrindo para o jardim de inverno
    screen(x,y+200,zCore+dCore/2,bayW-220,h-240,24,{mat:'vidro',label:'Caixilho interno do jardim de inverno'});
    box('montante',3,'Montante de correr interno',x,y+200,zCore+dCore/2,65,h-240,95);
    // Pele externa translúcida: painéis deslizantes de policarbonato canelado e vidro limpo
    screen(x-bayW*.23,y+200,zWG+dWG/2,Math.round(bayW*.48),h-230,28,{mat:i%2?'policarb':'vidro',label:'Painel móvel do jardim de inverno'});
    screen(x+bayW*.23,y+200,zWG+dWG/2,Math.round(bayW*.48),h-230,28,{mat:i%2?'vidro':'policarb',label:'Folha transparente do jardim de inverno'});
   }
   for(const s of [-1,1]){
    screen(s*w/2,y+200,zCore,dCore,h-200,180,{angle:90,mat:'hfConcreto',label:'Empena lateral existente'});
    screen(s*w/2,y+200,zWG,dWG,h-200,30,{angle:90,mat:'vidro',label:'Fechamento lateral do jardim de inverno'});
   }
  }
  slab(0,top,zCore,w,dCore,4,'laje',220);
  slab(0,top,zWG,w,dWG+dBalc,4,'laje',180);

  // Apartamento modelo completo no 2º pavimento (k=1) integrado ao profundo jardim de inverno
  apartmentUnit(-5200,h+235,1400,13200,11400);
  terrace(5800,h+235,zWG,7600,3500,true);
  // Trilhos externos, folhas de correr e cortinas recuadas dão espessura ao jardim de inverno.
  for(let k=0;k<n;k++)for(let i=0;i<bays;i++){
   const x=(i+.5-bays/2)*bayW,y=k*h,z=zWG+dWG/2;
   box('montante',3,'Encontro das folhas deslizantes',x,y+200,z+35,48,h-230,68,{color:'#8b9290'});
   box('travessa',3,'Trilho do jardim de inverno',x,y+h-95,z,bayW,65,110);
   if((i+2*k)%5===0||(k===1&&Math.abs(x)<11500))continue;
   const width=bayW*(.16+((i*3+k)%4)*.12);
   box('cortina',3,'Cortina recolhida do jardim de inverno',x+(i%2?1:-1)*(bayW-width)*.46,y+250,z-380,width,h-400,105,
    {color:['#ddd6c6','#eee7d7','#c6bdac'][(i+k)%3]});
  }
  return;
 }

 if(id==='unite'){
  const pilot=6200,bays=20,bayW=w/bays,colors=['#ce9d54','#bf6d58','#588a8e'];
  // Esplanada sob os pilotis esculturais em béton brut
  slab(0,0,0,w*.94,d*.84,0,'hfPiso',80);
  box('hfConcreto',2,'Hall de entrada sob pilotis',-w*.05,80,0,11500,pilot-80,9800);
  screen(-w*.05,80,4920,8600,pilot-400,35,{mat:'vidro',label:'Pan de verre do hall'});
  for(let i=-7;i<=7;i++){
   const px=i*8400;
   for(const s of [-1,1]){
    // Pares de pilotis esculturais troncônicos e vigas transversais monumentais
    box('hfConcreto',1,'Piloti escultural em béton brut',px,80,s*d*.27,1350,pilot-880,2100);
    box('hfConcreto',1,'Capitel alargado do piloti',px,pilot-1450,s*d*.27,1650,650,2800);
   }
   box('hfConcreto',1,'Viga transversal dos pilotis',px,pilot-800,0,1500,800,d*.88);
   if(i%3===0){
    box('canteiro',5,'Floreira da esplanada',px+4200,80,d*.34,3600,460,1500);
    item('hfPalmeira',px+4200,500,d*.34,i*18,.95);
    box('banco',5,'Banco de concreto bruto',px+4200,80,-d*.34,2200,450,520);
   }
  }
  // Mesa coletiva sob obloco
  slab(0,pilot-220,0,w,d,2,'hfConcreto',220);

  for(let k=0;k<n;k++){
   const y=pilot+k*h,isStreet=k===6||k===7;
   slab(0,y,0,w,d,2,'laje',200);
   // "Rue intérieure" (corredor interno longitudinal a cada 3 andares)
   if(k%3===1){
    slab(0,y+200,0,w-2400,2600,2,'hfPiso',30);
    for(const s of [-1,1])box('parede',3,'Vedação da rue intérieure',0,y+230,s*1350,w-3200,h-260,95);
   }
   for(const s of [-1,1]){
    for(let i=0;i<bays;i++){
     const x=(i-(bays-1)/2)*bayW;
     // Caixilho recuado das unidades
     screen(x,y+200,s*(d/2-1750),bayW-260,h-220,24,{mat:'vidro',label:'Envidraçamento recuado da loggia'});
     if(isStreet){
      // Galeria comercial de pé-direito duplo nos níveis 7 e 8 com brises verticais de concreto
      for(let f=-2;f<=2;f++)box('hfConcreto',3,'Brise vertical da rua comercial',x+f*Math.round(bayW/5),y+200,s*(d/2-350),140,h-200,720);
     }else{
      // Loggias brise-soleil com paredes laterais policromáticas e prateleira horizontal
      screen(x-bayW/2+90,y+200,s*(d/2-850),1750,h-220,150,{angle:90,mat:'hfConcreto',color:colors[(i+k)%3],label:'Divisória policromática da loggia'});
      box('hfConcreto',3,'Guarda-corpo em béton brut',x,y+200,s*(d/2-110),bayW-140,1020,140);
      box('hfConcreto',3,'Quebra-sol horizontal da loggia',x,y+Math.round(h*.58),s*(d/2-480),bayW-140,130,860);
     }
    }
   }
   // Empena cega moldada em concreto bruto e fachada estreita escalonada
   for(const s of [-1,1])screen(s*w/2,y+200,0,d,h-200,220,{angle:90,mat:'hfConcreto',label:'Empena em béton brut'});
  }

  // Terraço-jardim escultural na cobertura (y = pilot + top)
  const ry=pilot+top;
  slab(0,ry,0,w,d,4,'hfConcreto',260);
  for(const s of [-1,1]){
   screen(0,ry+260,s*(d/2-120),w,1750,180,{mat:'hfConcreto',label:'Platibanda alta do terraço'});
   screen(s*(w/2-120),ry+260,0,d-240,1750,180,{angle:90,mat:'hfConcreto',label:'Platibanda lateral do terraço'});
  }
  // Chaminés de ventilação troncônicas esculturais
  box('tamb',4,'Base da chaminé de ventilação',w*.22,ry+260,-1800,4600,3200,4600,{color:'#c4c2b8'});
  box('funil',4,'Chaminé escultural de ventilação',w*.22,ry+3460,-1800,6800,5200,6800,{color:'#d0cec4'});
  box('tamb',4,'Segunda chaminé cilíndrica',-w*.32,ry+260,2400,3800,5400,3800,{color:'#c4c2b8'});
  // Ginásio abobadado, torre de elevadores, creche, solário e piscina infantil (hfMosaicoAgua)
  box('arco',4,'Ginásio abobadado da cobertura',-w*.18,ry+260,0,21000,6400,11200,{color:'#cbc9bf'});
  box('hfConcreto',4,'Torre de comando dos elevadores',-w*.03,ry+260,-1200,10200,8800,8600);
  box('modulo',4,'Pavilhão da creche e solário',w*.08,ry+260,-2800,14500,4200,7800,{color:'#d4d1c7'});
  steps(w*.08,ry+260,3200,6400,3600,-4200,10);
  box('hfMosaicoAgua',4,'Piscina infantil na cobertura',w*.34,ry+260,2200,9200,220,6400);
  box('agua',4,'Espelho d’água infantil',w*.34,ry+480,2200,8600,90,5800);
  box('hfConcreto',4,'Murada de vento do teatro aberto',w*.44,ry+260,0,320,4200,14000);

  // Apartamento modelo completo no pavimento k=1 com vista pela loggia sul
  apartmentUnit(-w*.14,pilot+h+235,d*.23,12400,9200);
  bed(-w*.14,pilot+h+235,-d*.25,6200,6400,true);
  return;
 }

 if(id==='mountain'){
  const cols=8,rows=6,W=w/cols,D=d/rows;
  // Base de estacionamento com fachada monumental em alumínio perfurado (mural do Monte Everest nas faces norte e oeste)
  const maxY=7*h,tones=['#718691','#8da1ab','#aabec3','#c8d6da'];
  for(let i=0;i<cols;i++){
   const x=(i-3.5)*W,topCol=(1+Math.floor(((7-i)+5)*.55))*h;
   for(let lv=0;lv<Math.round(topCol/h);lv++){
    screen(x,lv*h,-d/2,W-60,h-40,140,{mat:'hfAluminio',color:tones[(i+lv)%4],label:'Fachada perfurada do estacionamento (Everest)'});
   }
  }
  for(let j=0;j<rows;j++){
   const z=(j-2.5)*D,topRow=(1+Math.floor((7+(5-j))*.55))*h;
   for(let lv=0;lv<Math.round(topRow/h);lv++){
    screen(-w/2,lv*h,z,D-60,h-40,140,{angle:90,mat:'hfAluminio',color:tones[(j+lv)%4],label:'Painel perfurado oeste do estacionamento'});
   }
  }
  // Galeria diagonal do elevador inclinado na empena oeste
  bar('aco',2,'Galeria do funicular diagonal',[-w/2-450,maxY,-d/2+4000],[-w/2-450,h,d/2-4000],1800,900);

  // Cascata diagonal de 48 residências com terraços ajardinados escalonados (descendo para Sudeste +X/+Z)
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   // Unifica as células (i=3, j=2) e (i=4, j=2) no nível 5 para a cobertura/unidade modelo ampla
   if(i===4&&j===2)continue;
   const isModel=i===3&&j===2;
   const uw=isModel?W*2:W;
   const x=isModel?(3.5-3.5)*W:(i-3.5)*W,z=(j-2.5)*D;
   const level=isModel?5:1+Math.floor(((7-i)+(5-j))*.55),y=level*h;

   grid(x,0,z,uw-750,D-750,y,isModel?2:1,'pilar');
   slab(x,y,z,uw,D,2,'laje',200);

   if(isModel){
    // Envoltória arquitetônica aberta em madeira e vidro para a unidade modelo no nível 5
    const rD=Math.round(D*.64),rz=z-D*.16;
    screen(x,y+200,rz-rD/2,uw-240,h-200,140,{mat:'hfCedro',label:'Parede posterior em madeira'});
    for(const s of [-1,1])screen(x+s*(uw-240)/2,y+200,rz,rD,h-200,140,{angle:90,mat:'hfCedro',label:'Empena lateral de madeira'});
    screen(x,y+200,rz+rD/2,uw-320,h-240,26,{mat:'vidro',label:'Caixilho panorâmico do terraço'});
    deck(x,y+200,z+D*.30,uw-220,Math.round(D*.36));
    box('canteiro',5,'Floreira em L da unidade modelo',x,y+320,z+D*.46,uw-240,640,580);
    box('canteiro',5,'Floreira lateral do terraço',x+uw/2-340,y+320,z+D*.28,560,640,Math.round(D*.36));
    slab(x,y+h,rz,uw,rD+400,4,'laje',180);
    apartmentUnit(x,y+235,z-D*.04,uw-1400,D-1400);
   }else{
    const rD=Math.round(D*.58),rz=z-D*.18;
    box('modulo',3,'Unidade residencial revestida em madeira',x,y+200,rz,uw-320,h-200,rD,{color:'#b7926e'});
    screen(x,y+300,rz+rD/2+15,uw-720,h-460,30,{mat:'vidro',label:'Porta-balcão do terraço'});
    deck(x,y+200,z+D*.30,uw-200,Math.round(D*.34));
    // Floreira perimetral em L com vegetação
    box('canteiro',5,'Floreira frontal do terraço',x,y+320,z+D*.46,uw-260,620,560);
    box('canteiro',5,'Floreira lateral em L',x+uw/2-340,y+320,z+D*.28,540,620,Math.round(D*.34));
    slab(x,y+340+560,z+D*.46,uw-380,440,5,'grama',110);
    if(level!==5&&(i+j)%2===0)item('hfSamambaia',x-uw*.22,y+860,z+D*.46,(i*37)%360,.88);
    slab(x,y+h,rz,uw,rD+250,4,'laje',180);
   }
  }
  return;
 }

 if(id==='oito'){
  // Dois pátios internos ajardinados dentro dos laços do 8 + passagem central no nó da gravata-borboleta
  slab(0,0,0,16000,24000,0,'hfPiso',70);
  for(const s of [-1,1]){
   const cx=s*w*.26;
   slab(cx,0,0,w*.28,d*.46,0,'grama',70);
   slab(cx,70,0,w*.18,d*.12,0,'hfPiso',50);
   if(s===1){
    box('hfMosaicoAgua',2,'Espelho d’água do pátio leste',cx+3500,70,-4200,11000,140,7800);
    box('agua',2,'Lâmina d’água do pátio',cx+3500,210,-4200,10400,70,7200);
   }
   for(const dz of [-1,1]){
    box('canteiro',5,'Canteiro do pátio em oito',cx-s*3200,120,dz*9200,4200,480,1800);
    item('hfPalmeira',cx-s*3200-900,560,dz*9200,s*25,1);
    item('hfSamambaia',cx-s*3200+900,520,dz*9200,-s*35,.9);
    box('banco',5,'Banco do pátio interno',cx+s*2200,120,dz*5200,2400,450,520);
   }
  }

  const path=[[-.47,-.38],[-.24,-.45],[0,-.08],[.24,-.45],[.47,-.38],[.47,.40],[.34,.44],[.16,.44],[0,.08],[-.23,.45],[-.47,.38]];
  path.forEach(([a,c],i)=>{
   const [u,v]=path[(i+1)%path.length],len=Math.hypot((u-a)*w,(v-c)*d),rot=-Math.atan2((v-c)*d,(u-a)*w)*180/Math.PI;
   // Trecho reto da ala sul leste (i===6: de [.34,.44] a [.16,.44]) recebe a unidade modelo aberta no nível k=1
   const isSouthModelWing=i===6;
   const num=isSouthModelWing?1:Math.ceil(len/7200);
   for(let j=0;j<num;j++){
    const t=(j+.5)/num,x=(a+(u-a)*t)*w,z=(c+(v-c)*t)*d;
    const N=isSouthModelWing?6:Math.max(2,Math.round(2+8*(x/w+.5)));
    const segW=len/num,wingD=8800;
    for(let k=0;k<N;k++){
     // Libera a passagem pública no térreo sob o cruzamento central do 8
     if(k===0&&Math.abs(x)<11000&&Math.abs(z)<9500)continue;
     const y=k*h;
     box('laje',2,'Laje da fita em oito',x,y,z,segW+120,200,wingD,{ry:rot});
     // Passarela contínua (ciclovia/passeio de ipê) bordejando o pátio interno em cada nível
     const inSign=z>=0?-1:1;
     box('hfIpe',2,'Rampa-passeio contínua',x,y+60,z+inSign*(wingD/2+950),segW+100,120,1900,{ry:rot});
     box('guarda',3,'Guarda-corpo da rampa-passeio',x,y+1050,z+inSign*(wingD/2+1820),segW+80,75,75,{ry:rot});

     if(isSouthModelWing&&k===1){
      // Pavimento aberto com paredes de vidro e estuque para o apartamento modelo da ala sul
      screen(x,y+200,z+wingD/2-80,segW-200,h-220,28,{mat:'vidro',label:'Fachada sul envidraçada da unidade modelo'});
      screen(x,y+200,z-wingD/2+80,segW-200,h-220,28,{mat:'vidro',label:'Fachada do pátio da unidade modelo'});
      for(const s of [-1,1])screen(x+s*(segW/2-90),y+200,z,wingD-160,h-220,160,{angle:90,mat:'hfEstuque',label:'Divisória da ala sul'});
      apartmentUnit(x-2200,y+235,z,13400,7600);
      bed(x+7400,y+235,z,5400,6800,true);
     }else{
      box('modulo',3,'Ala residencial em fita',x,y+200,z,segW-140,h-220,wingD-700,{ry:rot,color:k===0?'#8798a1':'#a7b5b8'});
      box('vidro',3,'Faixa envidraçada da ala',x,y+550,z+(z>=0?1:-1)*(wingD/2-310),segW-380,h-920,28,{ry:rot});
     }
    }
    // Cobertura verde inclinada e passeio superior de ipê
    box('hfIpe',4,'Passeio elevado de cobertura',x,N*h,z,segW+120,130,wingD,{ry:rot});
    box('grama',4,'Teto verde inclinado',x,N*h+130,z,segW-180,85,Math.round(wingD*.55),{ry:rot});
   }
  });
  return;
 }

 if(id==='aqua'){
  const podN=3,podY=podN*h,podW=Math.round(w*1.28),podD=Math.round(d*1.42),modelK=6;
  // Embasamento (pódio de 3 pavimentos) com revestimento em granito e vidro
  for(let k=0;k<podN;k++){
   const y=k*h;
   slab(0,y,d*.12,podW,podD,2,'hfGranito',240);
   screen(0,y+240,d*.12+podD/2,podW-600,h-260,32,{mat:'vidro',label:'Cortina de vidro do pódio'});
   screen(0,y+240,d*.12-podD/2,podW-600,h-260,160,{mat:'hfGranito',label:'Fechamento norte do pódio'});
   for(const s of [-1,1])screen(s*podW/2,y+240,d*.12,podD-400,h-260,32,{angle:90,mat:'vidro',label:'Lateral envidraçada do pódio'});
  }
  // Terraço-jardim do pódio com piscina (hfMosaicoAgua), deck de ipê, espreguiçadeiras (hfEspreg) e palmeiras (hfPalmeira)
  slab(0,podY,d*.12,podW,podD,2,'hfGranito',220);
  deck(0,podY+220,d*.58,podW-2400,Math.round(d*.42));
  box('hfMosaicoAgua',4,'Piscina do terraço do pódio',-4500,podY+340,d*.60,18500,180,5800);
  box('agua',4,'Lâmina d’água da piscina',-4500,podY+520,d*.60,17800,80,5200);
  for(let i=-2;i<=2;i++){
   item('hfEspreg',9200+i*1900,podY+340,d*.56,0,.95);
   if(i%2===0){
    box('canteiro',5,'Floreira do terraço do pódio',i*10500,podY+340,d*.75,3200,480,1400);
    item('hfPalmeira',i*10500-700,podY+780,d*.75,i*28,1);
    item('hfSamambaia',i*10500+700,podY+740,d*.75,-i*35,.9);
   }
  }
  for(const s of [-1,1]){
   box('guarda',4,'Guarda-corpo perimetral do pódio',0,podY+1150,d*.12+s*podD/2,podW,85,85);
   box('guarda',4,'Guarda-corpo lateral do pódio',s*podW/2,podY+1150,d*.12,85,85,podD);
  }

  // Torre de 82 andares com núcleo envidraçado e fitas senoidais orgânicas de concreto branco
  const strips=15,sideStrips=7;
  for(let k=0;k<n;k++){
   const y=k*h;
   if(k===modelK){
    // Pavimento aberto da sky-residence modelo (k=6, bem acima do pódio em k=3)
    box('hfConcreto',2,'Núcleo central de elevadores',0,y,0,Math.round(w*.32),h,Math.round(d*.30));
    grid(0,y,0,Math.round(w*.82),Math.round(d*.76),h,4,'pilar');
    for(const s of [-1,1]){
     screen(0,y+230,s*d*.40,Math.round(w*.86),h-230,28,{mat:'vidro',label:'Cortina de vidro da unidade modelo'});
     screen(s*w*.43,y+230,0,Math.round(d*.80),h-230,28,{angle:90,mat:'vidro',label:'Cortina lateral da unidade modelo'});
    }
    apartmentUnit(0,y+265,d*.20,14200,8800);
    bed(-w*.24,y+265,-d*.20,7200,7200,true);
    bath(w*.24,y+265,-d*.20,5200,4800,true);
   }else{
    box('modulo',3,'Corpo envidraçado da torre',0,y,0,Math.round(w*.86),h,Math.round(d*.80),{color:'#6e93a1'});
    for(const s of [-1,1])screen(0,y+230,s*d*.402,Math.round(w*.84),h-250,20,{mat:'vidro',label:'Pele de vidro reflexivo'});
   }
   // Fitas senoidais contínuas de lajes de varanda em concreto branco (ondas biomórficas)
   for(let i=0;i<strips;i++){
    const front=t=>d/2+1500+2350*(Math.sin(t*.58+k*.18)*Math.cos(k*.07)+.45*Math.cos(t*.95-k*.24));
    const back=t=>-d/2-1500-2250*(Math.sin(t*.64-k*.15)*Math.cos(k*.09)+.45*Math.sin(t*.88+k*.21));
    const x=((i+.5)/strips-.5)*w;
    const f0=front(i-.5),f1=front(i+.5),b0=back(i-.5),b1=back(i+.5);
    const depth=(f0+f1-b0-b1)/2;
    const part=slab(x,y,(f0+f1+b0+b1)/4,w/strips,depth,2,'laje',230);
    part.profile=[(b1-b0)/depth,(f1-f0)/depth,1];
    part.color='#e1ded5';
   }
   for(let j=0;j<sideStrips;j++){
    const z=((j+.5)/sideStrips-.5)*d*.78;
    const right=t=>w/2+900+1450*Math.sin(t*.75+k*.19);
    const left=t=>-w/2-900-1450*Math.cos(t*.72-k*.17);
    const r0=right(j-.5),r1=right(j+.5),l0=left(j-.5),l1=left(j+.5);
    const width=(r0+r1-l0-l1)/2;
    const part=slab((r0+r1+l0+l1)/4,y+5,z,width,d*.78/sideStrips,2,'laje',220);
    part.profile=[(l1-l0)/width,(r1-r0)/width,2];
    part.color='#e1ded5';
   }
  }
  slab(0,top,0,Math.round(w*.90),Math.round(d*.84),4,'laje',280);
  box('hfConcreto',4,'Coroa técnica superior',0,top+280,0,Math.round(w*.56),3400,Math.round(d*.48));
  return;
 }

 if(id==='leonard'){
  const modelK=48,laterais=[];
  // Base com lobby de pé-direito duplo e a famosa escultura espelhada "Bean" de Anish Kapoor sob o balanço
  slab(0,0,0,w*1.12,d*1.12,0,'hfGranito',120);
  box('bulbo',5,'Escultura metálica elíptica na base',w*.34,120,d*.36,9200,4200,6200,{color:'#bcc6ce'});

  for(let k=0;k<n;k++){
   const t=k/n,y=k*h;
   const isJenga=k>=44||k<=7;
   const W=Math.round(w*(.84+.16*Math.sin(k*1.25)*(isJenga?1.2:.65)));
   const D=Math.round(d*(.88+.12*Math.cos(k*.96)*(isJenga?1.2:.65)));
   const x=Math.round(Math.sin(k*1.74)*(550+t*t*3400));
   const z=Math.round(Math.cos(k*1.08)*(450+t*t*2800));

   slab(x,y,z,W,D,2,'laje',320);
   // Balanços extras ("Jenga blocks") nos pavimentos superiores e no sky-lounge (k=32)
   if(isJenga||k===31||k===32){
    const s1=k%2?1:-1,s2=(k>>1)%2?1:-1;
    const bx=x+s1*Math.round(W*.22),bz=z+s2*Math.round(D*.22),bW=Math.round(W*.66),bD=Math.round(D*.64);
    slab(bx,y,bz,bW+1400,bD+1400,2,'laje',300);
    box('vidro',3,'Guarda-corpo de vidro da varanda em balanço',bx,y+300,bz+s2*(bD/2+640),bW+1300,1100,45);
    if(k!==modelK){
     screen(bx,y+320,bz+s2*bD/2,bW,h-320,30,{mat:'vidro',label:'Volume Jenga em balanço'});
    }
   }

   if(k===modelK){
    // Penthouse modelo aberta no 49º pavimento (k=48) com núcleo de concreto e pele de vidro transparente
    box('hfConcreto',2,'Núcleo estrutural da penthouse',x,y+320,z-D*.08,Math.round(W*.28),h-320,Math.round(D*.26));
    grid(x,y+320,z,W-1200,D-1200,h-320,3,'pilar');
    for(const s of [-1,1]){
     screen(x,y+320,z+s*(D/2-180),W-360,h-320,30,{mat:'vidro',label:'Cortina de vidro da penthouse'});
     screen(x+s*(W/2-180),y+320,z,D-360,h-320,30,{angle:90,mat:'vidro',label:'Caixilho lateral da penthouse'});
     box('vidro',3,'Guarda-corpo da varanda da penthouse',x,y+320,z+s*(D/2-30),W,1100,40);
    }
    apartmentUnit(x,y+355,z+D*.14,Math.min(15200,W-2400),Math.min(10600,Math.round(D*.62)));
    bed(x-W*.20,y+355,z-D*.26,7200,6200,true);
    bath(x+W*.22,y+355,z-D*.26,5200,4800,true);
   }else{
    laterais.push({x,y,z,W,D});
    box('modulo',3,'Volume envidraçado deslocado',x,y+320,z,Math.round(W*.92),h-320,Math.round(D*.92),{color:'#7896a3'});
    for(const s of [-1,1]){
     screen(x,y+320,z+s*D*.465,Math.round(W*.90),h-320,24,{mat:'vidro',label:'Pele de vidro extraclaro'});
     box('hfConcreto',2,'Pilar-lâmina aparente',x+s*W*.44,y+320,z,480,h-320,820);
     box('vidro',3,'Guarda-corpo de varanda em balanço',x,y+320,z+s*(D/2-40),W,1050,40);
    }
   }
   if(k===n-1)slab(x,y+h,z,W,D,4,'laje',340);
  }
  // Nas faces laterais, a caixilharia recua em relação à ponta das lajes em balanço.
  for(const {x,y,z,W,D} of laterais)for(const side of [-1,1]){
   screen(x+side*W*.464,y+320,z,D*.90,h-320,24,{angle:90,mat:'vidro',label:'Caixilharia lateral recuada'});
  }
  return;
 }

 // id === 'steinway' (111 West 57th Street - SHoP Architects)
 const baseH=20400,baseW=Math.round(w*1.48),baseD=Math.round(d*.54),baseZ=-Math.round(d*.52),modelK=10;
 // Embasamento histórico Steinway Hall (Warren & Wetmore) em calcário (hfPedra), portal em arco e rotunda interna
 box('hfPedra',3,'Embasamento histórico Steinway Hall',0,0,baseZ,baseW,baseH,baseD);
 box('hfMarmore',3,'Cornija neoclássica do embasamento',0,baseH-900,baseZ,baseW+600,900,baseD+600);
 box('arco',3,'Arco monumental da 57th Street',0,0,baseZ-baseD/2-120,9600,11800,650,{color:'#bfb29e'});
 screen(0,0,baseZ-baseD/2+120,8400,10600,40,{mat:'vidro',label:'Vitral do pórtico Steinway Hall'});
 for(let i=-3;i<=3;i++)if(i){
  box('hfPedra',3,'Pilastra clássica de calcário',i*5400,0,baseZ-baseD/2-90,950,baseH-900,420);
 }
 // Terraço ajardinado sobre o embasamento histórico
 deck(0,baseH,baseZ,baseW-1800,baseD-1800);
 for(const s of [-1,1]){
  box('canteiro',5,'Floreira do terraço Steinway',s*baseW*.32,baseH+120,baseZ,4600,520,1800);
  item('hfSamambaia',s*baseW*.32,baseH+580,baseZ,s*25,.95);
 }

 // Torre ultra-esbelta com recuos escalonados (setbacks), pilastras de terracota (hfTijolo) e filigrana de bronze (aco)
 for(let k=0;k<n;k++){
  const t=k/n,y=k*h;
  const tier=Math.floor(t*t*14)/14;
  const W=Math.round(w*(1-.26*Math.floor(t*t*6)/6));
  const D=Math.round(d*(1-.74*tier));
  const z=(d-D)/2;

  slab(0,y,z,W,D,2,'laje',300);

  if(k===modelK){
   // Residência de andar inteiro modelo (k=10, acima do embasamento histórico)
   box('hfConcreto',2,'Hall privado e núcleo de elevadores',0,y+300,z-D*.14,Math.round(W*.30),h-300,Math.round(D*.24));
   for(const s of [-1,1]){
    screen(0,y+300,z+s*(D/2-140),W-320,h-300,30,{mat:'vidro',label:'Fachada norte-sul envidraçada Central Park'});
    for(let m=-3;m<=3;m++)box('aco',3,'Montante de bronze da residência',m*Math.round(W/7),y+300,z+s*(D/2-120),95,h-300,160);
    for(let j=0;j<5;j++){
     const pz=z+(j-2)*D/5;
     screen(s*W*.48,y+300,pz,Math.round(D/6.2),h-300,240,{angle:90,mat:'hfTijolo',label:'Pilastra frisada de terracota'});
     box('aco',3,'Filigrana vertical de bronze',s*W*.485,y+300,pz+Math.round(D/11),120,h-300,140);
    }
   }
   apartmentUnit(0,y+335,z+D*.16,Math.min(16200,W-2200),Math.min(11400,Math.round(D*.58)));
   bed(-W*.22,y+335,z-D*.28,7200,6400,true);
   bath(W*.22,y+335,z-D*.28,5400,4800,true);
  }else{
   box('modulo',3,'Corpo esbelto envidraçado',0,y+300,z,Math.round(W*.92),h-300,Math.round(D*.92),{color:'#7896a3'});
   for(const s of [-1,1]){
    screen(0,y+300,z+s*D*.465,Math.round(W*.88),h-300,24,{mat:'vidro',label:'Cortina de vidro com montantes de bronze'});
    for(let m=-2;m<=2;m++)box('aco',3,'Filigrana de bronze norte-sul',m*Math.round(W/5),y+300,z+s*D*.47,90,h-300,140);
    for(let j=0;j<5;j++){
     const pz=z+(j-2)*D/5;
     screen(s*W*.47,y+300,pz,Math.max(400,Math.round(D/6)),h-300,240,{angle:90,mat:'hfTijolo',label:'Lâmina de terracota esmaltada'});
     box('aco',3,'Aleta de bronze entre terracotas',s*W*.475,y+300,pz+Math.round(D/11),110,h-300,130);
    }
   }
  }
  // Guarda-corpo de bronze nos terraços de recuo (setbacks)
  if(k>0){
   const prevTier=Math.floor(((k-1)/n)*((k-1)/n)*14)/14;
   if(tier>prevTier){
    const prevD=Math.round(d*(1-.74*prevTier)),stepD=prevD-D;
    box('aco',3,'Parapeito de bronze do recuo escalonado',0,y+300,z-D/2-stepD/2,W,1050,Math.max(80,stepD));
   }
  }
  if(k===n-1){
   slab(0,y+h,z,W,D,4,'laje',300);
   // Coroa afilada escultural em bronze e terracota no topo
   for(const s of [-1,1]){
    box('hfTijolo',4,'Pináculo de terracota da coroa',s*W*.38,y+h+300,z,420,9200,Math.round(D*.78));
    box('aco',4,'Agulha de bronze da coroa',s*W*.18,y+h+300,z,260,13500,Math.round(D*.52));
   }
  }
 }
}
