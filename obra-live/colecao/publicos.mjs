import {kit,tau} from './pecas.mjs';

function stadium(b,p){
 const {w,d,id}=p,{box,bar,ringBeam,slab,pole,screen,item}=kit(b),oval=id==='ninho',maracana=id==='maracana',wembley=id==='wembley';
 const radiusX=w/2,radiusZ=d/2,pitchX=105000,pitchZ=68000,innerX=oval?96000:80000,innerZ=oval?51500:48000;
 const height=maracana?32000:wembley?47500:49000;
 box('disco',0,'Esplanada e anel de implantação da arena',0,-1200,0,w+8000,1200,d+8000,{color:'#aba9a0'});
 box('anel',0,'Anel pavimentado de circulação externa',0,-180,0,w+4000,200,d+4000,{color:'#c7c3b8'});
 if(oval){
  box('disco',2,'Pista olímpica de atletismo',0,40,0,186000,150,94000,{color:'#b56a55'});
  for(let lane=0;lane<4;lane++)ringBeam('modulo',2,'Raia demarcada da pista',82000+lane*2800,41500+lane*1400,200,18,90,48);
 }else{
  box('disco',2,'Anel técnico do fosso e entorno do gramado',0,40,0,innerX*1.96,150,innerZ*1.96,{color:maracana?'#708896':'#7b807c'});
 }
 box('grama',2,'Campo oficial de futebol',0,230,0,pitchX,100,pitchZ);
 for(let i=0;i<10;i+=2)box('grama',2,'Faixa de corte do gramado',((i+.5)/10-.5)*pitchX,330,0,pitchX/10,12,pitchZ,{color:'#86ab73'});
 function line(a,c,width=180){bar('modulo',5,'Demarcação oficial do campo',[a[0],360,a[1]],[c[0],360,c[1]],24,width,{color:'#f6f4e1'})}
 for(const s of [-1,1]){
  const x=s*pitchX/2;
  line([x,-pitchZ/2],[x,pitchZ/2]);
  line([-pitchX/2,s*pitchZ/2],[pitchX/2,s*pitchZ/2]);
  const pen=x-s*16500;
  line([pen,-20160],[pen,20160]);
  for(const side of [-1,1])line([x,side*20160],[pen,side*20160]);
  const goalArea=x-s*5500;
  line([goalArea,-9160],[goalArea,9160]);
  for(const side of [-1,1])line([x,side*9160],[goalArea,side*9160]);
  box('modulo',5,'Marca do pênalti',x-s*11000,360,0,360,26,360,{color:'#f6f4e1'});
  for(const zz of [-3660,3660]){
   pole(x,350,zz,200,2440,'aco');
   pole(x+s*1800,350,zz,120,2440,'aco');
   bar('aco',5,'Suporte superior da rede',[x,2780,zz],[x+s*1800,2780,zz],90,90,{color:'#e8e8e0'});
  }
  box('aco',5,'Travessão da baliza',x,2790,0,7320,150,160,{ry:90,color:'#f5f4e8'});
  screen(x+s*900,350,0,1800,2420,7300,{angle:90,label:'Rede lateral e fundo da baliza'});
  screen(x+s*1800,350,0,7320,2420,24,{angle:90,label:'Rede posterior da baliza'});
 }
 line([0,-pitchZ/2],[0,pitchZ/2]);
 ringBeam('modulo',5,'Círculo central do gramado',9150,9150,360,24,180);
 box('modulo',5,'Ponto central do campo',0,360,0,420,28,420,{color:'#f6f4e1'});

 // Camarote Presidencial e Hospitality Skybox com vista panorâmica para o gramado (eixo sul, cota 14.500 mm)
 const vipY=14500,vipZ=innerZ+7400,vipW=14800,vipD=7600;
 box('hfConcreto',1,'Console estrutural do camarote presidencial',0,vipY-650,vipZ,vipW+600,530,vipD+400);
 box('hfMarmore',2,'Piso de mármore do camarote VIP',0,vipY-120,vipZ+500,vipW,120,vipD-1000);
 box('hfIpe',2,'Terraço deck panorâmico do camarote',0,vipY-110,vipZ-vipD/2+600,vipW,110,1200);
 screen(0,vipY,vipZ-vipD/2+40,vipW-200,1150,28,{label:'Guarda-corpo de vidro do camarote VIP'});
 screen(0,vipY,vipZ+vipD/2-70,vipW,3100,140,{mat:'hfNogueira',label:'Painel acústico de nogueira do camarote'});
 for(const s of [-1,1]){
  screen(s*(vipW/2-70),vipY,vipZ+300,vipD-800,3100,130,{mat:'hfEstuque',angle:90,label:'Fechamento lateral do camarote VIP'});
  item('hfArandela',s*3800,vipY+1750,vipZ+vipD/2-160,180,1);
 }
 screen(4500,vipY,vipZ+1400,vipD-3000,2500,95,{mat:'parede',angle:90,label:'Divisória do lavabo VIP'});
 slab(0,vipY+3100,vipZ,vipW+400,vipD+400,4,'laje',180);

 // Composição interna HF2 do Camarote Presidencial (enquadrada por interiorView)
 box('hfTapete',2,'Tapete do lounge presidencial',-3100,vipY,vipZ+200,5600,18,4200);
 item('hfSofa',-3200,vipY,vipZ-1250,0,1);
 item('hfSofaMod',-5100,vipY,vipZ+350,90,.92);
 item('hfPoltrona',-1100,vipY,vipZ-150,-70,.92);
 item('hfPoltrona',-1100,vipY,vipZ+1050,-110,.92);
 item('hfMesaVidro',-3000,vipY,vipZ+250,0,.92);
 item('hfRackTV',-3100,vipY,vipZ+3150,180,.95);
 item('hfApoio',-5100,vipY,vipZ-1250,0,.84);
 item('hfMesa',1150,vipY,vipZ-350,0,.94);
 for(const a of [-1,1]){
  for(const dx of [-520,520])item('hfCadeira',1150+dx,vipY,vipZ-350+a*780,a>0?180:0,.9);
  item('hfCadeira',1150+a*1080,vipY,vipZ-350,a>0?90:-90,.9);
 }
 item('hfFrigo',-350,vipY,vipZ+3100,180,.9);
 item('hfPia',1050,vipY,vipZ+3150,180,.92);
 item('hfCubaInox',950,vipY+440,vipZ+3150,180,.86);
 item('hfCooktop',2250,vipY+860,vipZ+3150,180,.86);
 box('hfMarmore',5,'Ilha gourmet e skybar do camarote',1350,vipY,vipZ+1650,3100,920,740);
 for(const k of [-1,0,1])item('hfBanqueta',1350+k*920,vipY,vipZ+1020,0,.88);
 item('hfCuba',5450,vipY,vipZ+3100,180,.88);
 item('hfVaso',6550,vipY,vipZ+3100,180,.88);
 for(const s of [-1,1]){
  item('hfPoltronaExt',s*4200,vipY,vipZ-vipD/2+620,180,.88);
  item('hfPalmeira',s*6550,vipY,vipZ-vipD/2+680,0,.92);
 }
 item('hfCentroCirc',0,vipY,vipZ-vipD/2+620,0,.82);
 item('hfPlanta',3550,vipY,vipZ+3100,0,.9);

 // Bancos de reservas e área técnica à beira do campo
 for(const s of [-1,1]){
  const bx=s*16000,bz=-pitchZ/2-3400;
  box('hfPiso',2,'Piso técnico do banco de reservas',bx,240,bz,8800,90,2400);
  box('hfAluminio',3,'Cobertura aerodinâmica do banco de reservas',bx,2480,bz-200,8600,120,2100);
  screen(bx,330,bz-1100,8400,2150,24,{label:'Anteparo translúcido da comissão técnica'});
  for(let k=-3;k<=3;k++)item('hfCadeira',bx+k*1100,330,bz-350,0,.88);
 }

 const count=48,rows=maracana?10:13;
 for(let i=0;i<count;i++){
  const a=i/count*tau,c=(i+1)/count*tau,mid=(a+c)/2;
  const isVipBay=i===11||i===12;
  function band(rx,rz,y,hh,width,mat,label,col){
   bar(mat,mat==='telha'?4:2,label,[rx*Math.cos(a),y,rz*Math.sin(a)],[rx*Math.cos(c),y,rz*Math.sin(c)],hh,width,{color:col});
  }
  for(let j=0;j<rows;j++){
   if(isVipBay&&j>=2&&j<=8)continue;
   const t=(j+.5)/rows,rx=innerX+(radiusX-innerX)*.88*t,rz=innerZ+(radiusZ-innerZ)*.88*t;
   const seatCol=maracana?['#5e97b8','#dfc35b','#76a784','#e6e6de'][j%4]:oval?(j%3===0?'#c25246':'#af695c'):(j===6?'#3b424c':'#ba594d');
   band(rx,rz,1800+height*.78*t,height*.65/rows,(radiusZ-innerZ)*.9/rows,'modulo','Anel de arquibancada',seatCol);
  }
  const y=height*(oval?.88+.14*Math.cos(2*mid):1);
  band(radiusX*.86,radiusZ*.84,y,550,Math.min(radiusX,radiusZ)*.27,'telha','Membrana da cobertura principal',oval?'#a6acab':maracana?'#f0EFE6':'#e7e8e1');
  band(radiusX*.72,radiusZ*.70,y-420,360,1200,'aco','Anel interno de tração e iluminação',maracana?'#d6dad8':'#8a9296');
  const x=radiusX*Math.cos(a),z=radiusZ*Math.sin(a);
  pole(x,0,z,oval?1450:1100,y,oval?'aco':'pilar');
  if(oval){
   for(const jump of [3,-4,6])bar('aco',3,'Treliça entrelaçada do Ninho de Pássaro',[x,0,z],[radiusX*Math.cos(a+jump*tau/count),y,radiusZ*Math.sin(a+jump*tau/count)],1100,1100,{color:'#bac1be'});
  }else{
   bar('aco',1,'Viga radial em balanço da cobertura',[x,y,z],[radiusX*.69*Math.cos(a),y-950,radiusZ*.70*Math.sin(a)],680,520,{color:maracana?'#cfd4d2':'#7e888d'});
   if(maracana&&i%2===0)bar('pilar',1,'Mão-francesa monumental do Maracanã',[x*.94,0,z*.94],[x,y*.72,z],1300,1100,{color:'#b9b7ae'});
  }
 }
 if(wembley){
  const curve=t=>[w*(t-.5),8000+125000*Math.sin(Math.PI*t),-d*.42-17000*Math.sin(Math.PI*t)];
  for(let i=0;i<32;i++){
   const a=curve(i/32),c=curve((i+1)/32);
   bar('aco',4,'Arco treliçado inclinado de Wembley',a,c,3600,3600,{color:'#edece3'});
   if(i>3&&i<29&&i%2===0){
    bar('aco',4,'Cabo tirante norte do arco',a,[a[0]*.75,height,-d*.27],310,310);
    bar('aco',4,'Cabo tirante sul do arco',a,[a[0]*.75,height,d*.22],280,280);
   }
  }
  for(const s of [-1,1])box('anel',2,'Rampa helicoidal de acesso norte',s*w*.34,0,-d*.47,26000,18500,26000,{color:'#c5c3ba'});
 }
}

export function publicWorks(b,p){
 const {w,d,id}=p,{box,bar,slab,ringBeam,pole,grid,screen,item,steps}=kit(b);
 if(['wembley','ninho','maracana'].includes(id)){stadium(b,p);return}

 if(id==='comercio'){
  const waterD=22000,plazaD=d-waterD;
  slab(0,-240,-waterD/2,w,plazaD,0,'hfPiso',240);
  // Desenho geométrico radial em calçada portuguesa no Terreiro do Paço
  for(let i=-4;i<=4;i++)bar('hfMarmore',0,'Faixa radial de calçada portuguesa',[0,15,-8000],[i*16500,15,plazaD/2-14000],26,650);
  for(const r of [14000,28000,44000])ringBeam('hfMarmore',0,'Anel de calçada portuguesa',r,r,12,28,550,36,0,-8000);

  // Margem do Rio Tejo e Cais das Colunas na borda sul (+d/2)
  box('hfMosaicoAgua',0,'Leito estuarino do Rio Tejo',0,-680,d/2-waterD/2,w,440,waterD);
  box('agua',0,'Espelho das águas do Rio Tejo',0,-280,d/2-waterD/2,w,160,waterD);
  for(const s of [-1,1])box('hfGranito',1,'Muralha ribeirinha do cais',s*(w/4+5500),-450,d/2-waterD+900,w/2-11000,850,1800);
  box('hfMarmore',2,'Plataforma do Cais das Colunas',0,-250,d/2-waterD+2400,24000,480,5200);
  steps(0,-520,d/2-waterD+5200,18500,720,4800,7);
  for(const s of [-1,1]){
   const cx=s*8600,cz=d/2-waterD+3600;
   box('hfMarmore',1,'Pedestal do Cais das Colunas',cx,220,cz,2600,1900,2600);
   box('barraCircular',1,'Coluna de mármore do Tejo',cx,2120,cz,1350,8800,1350,{color:'#ebe6d8'});
   box('hfMarmore',1,'Capitel e esfera do Cais das Colunas',cx,10920,cz,1850,1100,1850);
  }

  // Três alas pombalinas com galerias em arcadas, Torreões e Arco Triunfal da Rua Augusta
  for(let side=0;side<3;side++){
   const horizontal=side===0,len=horizontal?w:plazaD*.92,N=horizontal?19:15,step=len/N,angle=horizontal?0:90;
   for(let i=0;i<N;i++){
    const along=((i+.5)/N-.5)*len;
    const x=horizontal?along:(side===1?-1:1)*(w/2-5200);
    const z=horizontal?-d/2+5500:along-waterD/2+3500;
    const gate=horizontal&&i===9,H=gate?17200:6200;
    box('arco',1,gate?'Arco Triunfal da Rua Augusta':'Arcada pombalina de cantaria',x,0,z,step*.98,H,7600,{ry:angle,color:gate?'#dfd7c4':'#d4c8b2'});
    box('modulo',3,gate?'Ático monumental do Arco da Rua Augusta':'Fachada amarela pombalina',x,H,z,step,gate?5600:7600,8800,{ry:angle,color:gate?'#dfd5be':'#d9ad68'});
    box('telha',4,'Telhado cerâmico das alas ministeriais',x,H+(gate?5600:7600),z,step+200,550,9400,{ry:angle,color:'#b97d60'});
    if(gate){
     for(const s of [-1,1])for(const col of [.22,.42]){
      box('barraCircular',3,'Coluna coríntia do Arco Triunfal',x+s*step*col,0,z+4100,980,16800,980,{color:'#e8e1d0'});
     }
     box('hfMarmore',4,'Cornija e relógio do Arco da Rua Augusta',x,22800,z,step*1.18,2200,7200);
     box('hfMarmore',4,'Pedestal escultórico de Viriato e Nuno Álvares',x,25000,z+1200,step*.78,1800,4200);
     box('modulo',5,'Alegoria da Glória coroando o Gênio e o Valor',x,26800,z+1200,2600,3800,1800,{color:'#ebe5d5',shape:'copa'});
     for(const s of [-1,1])box('modulo',5,'Escultura alegórica do Arco Triunfal',x+s*2600,26800,z+1400,1700,2700,1500,{color:'#ebe5d5',shape:'copa'});
    }else{
     for(const s of [-1,1]){
      const wx=horizontal?x+s*step*.23:x+(side===1?1:-1)*4500;
      const wz=horizontal?z+4500:z+s*step*.23;
      screen(wx,H+1200,wz,1600,2400,65,{angle,label:'Janela de sacada pombalina'});
      screen(wx,H+4400,wz,1600,2100,65,{angle,label:'Janela superior da ala pombalina'});
     }
    }
   }
  }
  for(const s of [-1,1]){
   const tx=s*(w/2-6500),tz=d/2-waterD-7500;
   box('modulo',3,'Torreão ribeirinho do Terreiro do Paço',tx,0,tz,14500,16800,14500,{color:'#d9ad68'});
   box('arco',1,'Portal em arco do torreão',tx,0,tz+7300,6800,6400,1200);
   box('telha',4,'Cobertura piramidal do torreão',tx,16800,tz,15400,2200,15400,{color:'#b97d60'});
  }

  // Monumento equestre de Dom José I no centro da praça
  const mz=-8000;
  box('disco',2,'Base escalonada em calcário lioz',0,0,mz,14600,650,11800,{color:'#d8d3c4'});
  box('hfMarmore',5,'Pedestal monumental de Machado de Castro',0,650,mz,7200,6900,5400);
  for(const s of [-1,1])box('modulo',5,'Grupo escultórico lateral do pedestal',s*4100,1200,mz,1600,3200,3400,{color:'#cfc9b8',shape:'copa'});
  const bronze={color:'#5d786b'};
  box('modulo',5,'Corpo do cavalo real em bronze',0,9500,mz,4400,1660,1450,{...bronze,shape:'copa'});
  for(const x of [-1160,1220])for(const z of [-400,400])bar('modulo',5,'Pata do cavalo em bronze',[x,9950,mz+z],[x+(x<0?-430:390),7500,mz+z],410,420,bronze);
  bar('modulo',5,'Pescoço do corcel real',[1280,10300,mz],[1910,11800,mz],900,820,bronze);
  box('modulo',5,'Cabeça do cavalo de D. José I',2180,11250,mz,1340,830,670,{...bronze,shape:'copa'});
  box('modulo',5,'Figura equestre do Rei Dom José I',-190,10750,mz,880,1700,680,{...bronze,shape:'copa'});
  box('modulo',5,'Elmo e pluma real',-180,12400,mz,580,600,520,{...bronze,shape:'copa'});

  // Café-Esplanada Martinho da Arcada & Lounge Pombalino junto à colunata oeste (enquadrado por interiorView)
  const cx=-w/2+17500,cz=-24000,floor=120;
  box('hfIpe',2,'Deck da esplanada histórica sob a arcada',cx,0,cz,15600,floor,11200);
  box('hfTapete',2,'Tapete do lounge da esplanada pombalina',cx-2800,floor,cz-800,5800,18,4400);
  for(const sx of [-1,1])for(const sz of [-1,1])pole(cx+sx*6800,floor,cz+sz*4800,180,3200,'pilarMad');
  box('telha',4,'Toldo arquitetônico da esplanada',cx,3320,cz,15800,140,11400,{color:'#dfd8c5'});
  item('hfSofa',cx-2800,floor,cz-2200,0,1);
  item('hfSofaMod',cx-4800,floor,cz-300,90,.92);
  item('hfPoltronaExt',cx-600,floor,cz-1100,-70,.95);
  item('hfPoltronaExt',cx-600,floor,cz+500,-110,.95);
  item('hfCentroCirc',cx-2700,floor,cz-450,0,.92);
  item('hfMesaVidro',cx-2700,floor,cz+1100,0,.88);
  item('hfAparador',cx-3000,floor,cz+3800,180,.95);
  for(const [tx,tz] of [[cx+2400,cz-2400],[cx+2400,cz+1200],[cx+5400,cz-600]]){
   item('hfMesa',tx,floor,tz,0,.9);
   for(const a of [-1,1]){
    item('hfCadeira',tx+a*880,floor,tz,a>0?90:-90,.88);
    item('hfCadeira',tx,floor,tz+a*760,a>0?180:0,.88);
   }
  }
  item('hfPia',cx+3400,floor,cz+4200,180,.9);
  item('hfFrigo',cx+5000,floor,cz+4200,180,.9);
  for(const sz of [-4600,0,4600]){
   box('canteiro',5,'Floreira pombalina da esplanada',cx+7100,floor,cz+sz,900,480,1800);
   item('hfSamambaia',cx+7100,floor+380,cz+sz,90,.9);
  }
  item('hfPalmeira',cx-6400,floor,cz-4200,0,.95);
  item('hfPalmeira',cx-6400,floor,cz+4200,0,.95);
  item('hfPlanta',cx+600,floor,cz+4100,0,.92);
  return;
 }

 if(id==='superkilen'){
  const shades=['#b95451','#3a3f45','#789a64'];
  for(let j=0;j<3;j++)box('modulo',0,'Pavimento temático do setor '+(j+1),w*(j-1)/3,-180,0,w/3,180,d,{color:shades[j]});
  for(const [dx,dz,ww,dd,col] of [[-w*.41,-7500,18000,12000,'#cf5d56'],[-w*.25,6800,21000,13000,'#a24442']]){
   box('modulo',0,'Plano facetado da Praça Vermelha',dx,-165,dz,ww,175,dd,{color:col});
  }
  // Praça Preta (Mimers Plads): linhas brancas topográficas onduladas
  for(let k=0;k<16;k++)for(let j=0;j<10;j++){
   const fn=t=>[(k/16-.47)*w/3+2700*Math.sin(t*tau),55,(t-.5)*d*.92];
   bar('modulo',2,'Linha termoplástica branca ondulada',fn(j/10),fn((j+1)/10),28,220,{color:'#f2ede2'});
  }
  // Fonte Marroquina de Azulejos na Praça Preta
  const fx=-12800,fz=-7200;
  box('hfGranito',2,'Plataforma octogonal da fonte marroquina',fx,0,fz,8200,160,8200);
  box('anel',2,'Borda cerâmica da fonte marroquina',fx,160,fz,6800,620,6800,{color:'#46788e'});
  box('hfMosaicoAgua',2,'Espelho d’água em mosaico marroquino',fx,160,fz,6000,440,6000);
  box('tamb',5,'Taça central da fonte de Marraquexe',fx,600,fz,1850,1150,1850,{color:'#d8d0be'});
  box('disco',5,'Coroa d’água da fonte marroquina',fx,1750,fz,2600,220,2600,{color:'#7fc2c9'});

  // Brinquedo Polvo Escorregador Japonês na Praça Preta
  const ox=13500,oz=-7600;
  box('hfTapete',2,'Piso amortecedor do playground do polvo',ox,0,oz,9600,60,9600,{color:'#535961'});
  box('modulo',5,'Cabeça escultórica do polvo japonês',ox,1450,oz,4400,2900,4400,{color:'#a84255',shape:'copa'});
  for(let i=0;i<8;i++){
   const a=i*tau/8,ca=Math.cos(a),sa=Math.sin(a);
   bar('modulo',5,'Tentáculo-escorregador do polvo',[ox+ca*1600,1650,oz+sa*1600],[ox+ca*4300,120,oz+sa*4300],460,620,{color:'#b84b5e'});
  }

  // Oásis de Palmeiras & Lounge Urbano Superkilen (enquadrado por interiorView)
  const lx=1200,lz=5400,floor=140;
  box('hfTerrazzo',2,'Plataforma de granilite do lounge urbano',lx,0,lz,14800,floor,10600);
  box('hfTapete',2,'Tapete gráfico do oásis urbano',lx-2600,floor,lz-800,5600,18,4400);
  for(const sx of [-1,1])for(const sz of [-1,1])pole(lx+sx*6600,floor,lz+sz*4500,170,3100,'aco');
  for(let i=-4;i<=4;i++)box('vigaMad',4,'Pérgola de sombreamento do oásis',lx+i*1500,3240,lz,220,160,10400);
  item('hfSofa',lx-2600,floor,lz-2200,0,1);
  item('hfSofaMod',lx-4600,floor,lz-300,90,.92);
  item('hfPoltronaExt',lx-400,floor,lz-1100,-70,.95);
  item('hfPoltronaExt',lx-400,floor,lz+500,-110,.95);
  item('hfCentroCirc',lx-2500,floor,lz-450,0,.92);
  item('hfMesaVidro',lx-2500,floor,lz+1100,0,.88);
  item('hfAparador',lx-2600,floor,lz+3600,180,.92);
  for(const [tx,tz] of [[lx+2600,lz-1800],[lx+2600,lz+1800]]){
   item('hfMesa',tx,floor,tz,0,.92);
   for(const a of [-1,1]){
    item('hfCadeira',tx+a*900,floor,tz,a>0?90:-90,.9);
    item('hfCadeira',tx,floor,tz+a*760,a>0?180:0,.9);
   }
  }
  box('hfMarmore',5,'Bancada comunitária de churrasco argentino',lx+5600,floor,lz,800,920,3800);
  for(const k of [-1,0,1])item('hfBanqueta',lx+4850,floor,lz+k*1100,90,.88);
  for(const [px,pz] of [[lx-6100,lz-3900],[lx-6100,lz+3900],[lx+6100,lz-3900],[lx+6100,lz+3900]]){
   item('hfPalmeira',px,floor,pz,0,.96);
  }
  item('hfPlanta',lx+400,floor,lz+3800,0,.92);
  item('hfSamambaia',lx-4800,floor,lz+3800,0,.9);

  // Quadra de basquete, ringue de boxe tailandês e balanços na Praça Vermelha
  for(const s of [-1,1]){
   const x=-w/3+s*9800;
   box('modulo',5,'Demarcação da quadra de basquete',x,25,3000,125,40,11600,{color:'#f4d2bc'});
   box('modulo',5,'Linha lateral da quadra',-w/3,25,3000+s*5800,19600,40,125,{color:'#f4d2bc'});
   pole(x,0,3000,140,2800,'aco');
   box('modulo',5,'Tabela de basquete',x,2500,3000,100,1000,1700,{color:'#e1d7c7'});
  }
  const bx=-w*.27,bz=-8800;
  box('hfConcreto',2,'Plinto do ringue de boxe tailandês',bx,0,bz,5800,720,5800);
  for(const sx of [-1,1])for(const sz of [-1,1]){
   pole(bx+sx*2600,720,bz+sz*2600,130,1350,'aco');
   for(const ry of [1100,1500,1900])bar('aco',5,'Corda do ringue de Muay Thai',[bx+sx*2600,ry,bz-2600],[bx+sx*2600,ry,bz+2600],45,45,{color:'#eae6dc'});
  }
  for(let j=0;j<3;j++){
   const x=-w*.42+j*4000;
   for(const s of [-1,1])bar('aco',5,'Pórtico de balanço iraquiano',[x+s*1100,20,-9000],[x,3000,-8900],140,140,{color:'#d46b4c'});
   if(j<2)bar('aco',5,'Travessa superior de balanço',[x,2990,-8900],[x+4000,2990,-8900],150,150);
  }

  // Parque Verde (Den Grønne Park): colinas gramadas, ciclovia e arborização
  for(const [hx,hz,hw,hd] of [[w*.26,-6200,18000,11000],[w*.38,5800,21000,12500]]){
   box('grama',2,'Colina paisagística do Parque Verde',hx,0,hz,hw,620,hd,{color:'#6f935c'});
  }
  box('hfPiso',2,'Ciclovia sinuosa do Parque Verde',w/3,20,0,w/3-2000,45,3200);
  for(let i=0;i<10;i++)box('arvore',5,'Bosque de árvores internacionais',w*(.19+.28*(i%5)/4),0,(i%2-.5)*d*.58,2400,5400,2400);
  for(let i=0;i<6;i++)box('banco',5,'Banco urbano mundial',w*.20+i*4600,0,(-1)**i*d*.26,2800,480,620);
  return;
 }

 if(id==='highline'){
  const deckY=7000;
  for(let i=0;i<11;i++)for(const s of [-1,1]){
   const x=(i-5)*w/11;
   b.footing(x,s*4800,1400);
   pole(x,0,s*4800,580,5650,'aco');
   if(i<10)bar('aco',1,'Contraventamento do viaduto metálico',[x,3600,s*4800],[x+w/11,5550,s*4800],220,180,{color:'#4b534e'});
  }
  for(let i=0;i<22;i++)box('aco',1,'Viga transversal rebitada',((i+.5)/22-.5)*w,5550,0,340,1250,d,{color:'#4b534e'});
  for(const s of [-1,1]){
   box('aco',1,'Longarina ferroviária histórica do High Line',0,5550,s*(d/2-220),w,1350,420,{color:'#48504b'});
   box('guarda',3,'Guarda-corpo industrial contínuo',0,deckY+1050,s*(d/2-120),w,70,70);
   for(let k=0;k<=36;k++)box('poste',3,'Montante do guarda-corpo',(k/36-.5)*(w-300),deckY,s*(d/2-120),55,1050,55);
  }
  slab(0,6800,0,w,d,2,'laje',200);

  // Placas pré-moldadas de concreto intercaladas com canteiros lineares e trilhos ferroviários
  for(let i=0;i<46;i++){
   const x=((i+.5)/46-.5)*w;
   const isSundeck=x>-15500&&x<3500;
   const garden=isSundeck?1800:(1+Math.sin(i*.38))*1050+1550;
   box('hfPiso',2,'Prancha pré-moldada de concreto',x,deckY,0,w/46-24,80,d-2*garden);
   for(const s of [-1,1]){
    box('canteiro',5,'Canteiro linear de gramíneas perenes',x,deckY,s*(d-garden)/2,w/46-32,420,garden);
    if(i%4===0&&!isSundeck)item(i%8===0?'hfPalmeira':'hfSamambaia',x,deckY+340,s*(d-garden)/2,s*45,.88);
   }
   if(i%6===0&&!isSundeck){
    box('banco',5,'Banco peel-up em madeira ipê',x,deckY+80,2100,2400,480,620);
    box('arvore',5,'Árvore nativa de bétula do High Line',x,deckY+300,-d*.32,1900,4200,1900);
   }
   box('vigaMad',2,'Dormente ferroviário de madeira',x,deckY+40,-d*.34,240,110,2100);
  }
  for(const s of [-1,1])box('aco',3,'Trilho ferroviário original preservado',0,deckY+145,-d*.34+s*720,w,120,80,{color:'#6c5b4f'});

  // Mirante da 10ª Avenida, Arquibancada Sundeck & Lounge Linear (enquadrado por interiorView)
  const cx=-6000,cz=150,floor=deckY+160;
  box('hfIpe',2,'Deck escalonado do Sundeck e Mirante Urbano',cx,deckY+80,cz,17600,80,9200);
  box('hfIpe',2,'Arquibancada de madeira do mirante',cx-4200,floor,cz-3100,7200,380,1800);
  screen(cx,floor,d/2-380,15200,1400,28,{label:'Janela panorâmica de observação da avenida'});
  for(const sx of [-7800,0,7800]){
   for(const sz of [-4200,4200])pole(cx+sx,floor,cz+sz,160,3100,'aco');
   box('aco',4,'Pórtico de sombra do mirante',cx+sx,floor+3100,cz,200,220,8600);
  }
  box('hfTapete',2,'Tapete externo do lounge do High Line',cx-3100,floor,cz+400,5600,18,4100);
  item('hfSofa',cx-3200,floor,cz-900,0,1);
  item('hfSofaMod',cx-5100,floor,cz+800,90,.92);
  item('hfPoltronaExt',cx-1100,floor,cz+100,-70,.95);
  item('hfPoltronaExt',cx-1100,floor,cz+1600,-110,.95);
  item('hfCentroCirc',cx-3000,floor,cz+750,0,.92);
  item('hfEspreg',cx+2200,floor,cz-1600,0,.95);
  item('hfEspreg',cx+4200,floor,cz-1600,0,.95);
  item('hfEspreg',cx+6200,floor,cz-1600,0,.95);
  item('hfCentroCirc',cx+3200,floor,cz-1600,0,.78);
  item('hfMesa',cx+3600,floor,cz+1650,0,.92);
  for(const a of [-1,1]){
   item('hfCadeira',cx+3600+a*920,floor,cz+1650,a>0?90:-90,.9);
   item('hfCadeira',cx+3600,floor,cz+1650+a*760,a>0?180:0,.9);
  }
  item('hfPalmeira',cx-7400,floor,cz-3200,0,.95);
  item('hfPalmeira',cx+7400,floor,cz+3200,0,.95);
  item('hfPlanta',cx-7200,floor,cz+3200,0,.92);
  item('hfSamambaia',cx+7200,floor,cz-3200,0,.9);

  // Escadaria e torre envidraçada de acesso ao nível da rua
  b.bar('aco',2,'Escadaria de acesso da rua',[w*.35,0,d*.88],[w*.16,6900,d*.50],220,1850);
  screen(w*.36,0,d*.70,3200,7200,3200,{label:'Torre de vidro do elevador de acesso'});
  return;
 }

 if(id==='masp'){
  // Esplanada Cívica (Vão Livre do MASP) e espelhos d'água laterais sobre o salão subterrâneo
  slab(0,-260,0,w*1.14,d*1.36,0,'hfGranito',260);
  for(const s of [-1,1]){
   box('hfMosaicoAgua',0,'Espelho d’água lateral do belvedere',s*w*.41,-140,0,5400,160,d*.82);
   box('banco',5,'Banco de concreto do Vão Livre',s*w*.26,0,d*.40,6800,460,720);
  }
  // Dois grandes pórticos de concreto protendido vermelhos (Lina Bo Bardi)
  const red='#c74b40';
  for(const x of [-w*.47,w*.47])for(const z of [-d*.47,d*.47]){
   b.footing(x,z,3800);
   box('pilar',1,'Pilar monumental do pórtico vermelho',x,0,z,2100,24200,2400,{color:red});
  }
  for(const z of [-d*.47,d*.47]){
   box('viga',1,'Viga superior protendida vermelha',0,20600,z,w*1.02,3600,2200,{color:red});
   box('viga',1,'Viga inferior suspensa do 1º piso',0,7000,z,w*.96,1400,1800,{color:red});
   for(const x of [-w*.31,-w*.15,0,w*.15,w*.31]){
    box('aco',1,'Tirante vertical de suspensão das lajes',x,7200,z,360,13600,360,{color:red});
   }
  }
  // Dois pavimentos suspensos no bloco de vidro e concreto
  for(let k=0;k<2;k++){
   const y=8400+k*5650;
   slab(0,y,0,w*.94,d*.90,2,'laje',240);
   for(const s of [-1,1]){
    box('hfConcreto',3,'Peitoril de concreto aparente da fachada',0,y+240,s*d*.45,w*.94,1050,180);
    for(let i=0;i<20;i++)screen((i-9.5)*w*.94/20,y+1290,s*d*.45,w*.94/20-70,4150,32,{label:'Caixilho contínuo da galeria suspensa'});
    box('hfConcreto',3,'Peitoril transversal de concreto',s*w*.47,y+240,0,180,1050,d*.90);
    screen(s*w*.47,y+1290,0,d*.90,4150,32,{angle:90,label:'Fachada envidraçada transversal'});
   }
  }
  slab(0,19850,0,w*.95,d*.92,4,'laje',320);

  // 1º Pavimento Suspenso (cota 8.670 mm): Galeria Temporária, Biblioteca e Lounge de Leitura (enquadrado por interiorView)
  const floor1=8670;
  box('hfTerrazzo',2,'Piso em granilite da galeria do 1º pavimento',0,8640,0,w*.92,30,d*.86);
  box('hfTapete',2,'Tapete do salão de leitura e escultura',-3100,floor1,-600,6400,18,4800);
  screen(0,floor1,-4800,15600,2600,140,{mat:'hfCedro',label:'Painel expositivo em madeira da galeria'});
  for(const s of [-1,1])screen(s*8800,floor1,0,10800,2600,140,{mat:'hfEstuque',angle:90,label:'Parede museográfica da galeria'});
  item('hfSofa',-3200,floor1,-2100,0,1);
  item('hfSofaMod',-5200,floor1,-200,90,.94);
  item('hfPoltrona',-900,floor1,-1000,-70,.95);
  item('hfPoltrona',-900,floor1,700,-110,.95);
  item('hfCentro',-3100,floor1,-250,0,.94);
  item('hfMesaVidro',-3100,floor1,1350,0,.88);
  item('hfApoio',-5200,floor1,-2100,0,.86);
  item('hfAparador',-3100,floor1,3900,180,.96);
  for(let k=-2;k<=2;k++)item('hfEstante',k*2400,floor1,-4250,0,.94);
  for(const [tx,tz] of [[2800,-1600],[2800,1900]]){
   item('hfMesa',tx,floor1,tz,0,.94);
   for(const a of [-1,1]){
    item('hfCadeira',tx+a*950,floor1,tz,a>0?90:-90,.9);
    item('hfCadeira',tx,floor1,tz+a*780,a>0?180:0,.9);
   }
  }
  item('hfEscrivaninha',6200,floor1,-2200,90,.92);
  item('hfCadeira',5300,floor1,-2200,-90,.9);
  item('hfEscrivaninha',6200,floor1,1600,90,.92);
  item('hfCadeira',5300,floor1,1600,-90,.9);
  item('hfPlanta',-7200,floor1,-3600,0,.95);
  item('hfPlanta',-7200,floor1,3600,0,.95);
  item('hfPalmeira',7200,floor1,3600,0,.95);
  item('hfEspada',7200,floor1,-3600,0,.9);

  // 2º Pavimento Suspenso (cota 14.290 mm): Pinacoteca e Cavaletes de Cristal de Lina Bo Bardi
  const floor2=14290;
  for(let i=0;i<18;i++){
   const ex=(i%6-2.5)*9200,ez=(Math.floor(i/6)-1)*6800;
   box('hfConcreto',5,'Bloco base do cavalete de cristal',ex,floor2,ez,920,460,540);
   screen(ex,floor2+380,ez,1850,2100,28,{label:'Lâmina de vidro temperado do cavalete'});
   box('expositor',5,'Pintura do acervo em cavalete de cristal',ex,floor2+720,ez+25,1550,1350,65);
  }
  return;
 }

 if(id==='mac'){
  // Espelho d'água da Boa Viagem e cilindro estrutural central
  box('disco',0,'Base da esplanada do Mirante da Boa Viagem',0,-380,0,46000,180,46000,{color:'#d7d3c8'});
  box('anel',0,'Borda de concreto do espelho d’água',0,-220,0,41200,320,41200,{color:'#e8e4da'});
  box('disco',0,'Espelho d’água em mosaico do MAC',0,-200,0,39200,220,39200,{color:'#4da3ad'});
  box('tamb',1,'Fuste cilíndrico central de apoio',0,20,0,9000,5500,9000,{color:'#e5e2d7'});
  for(let i=0;i<6;i++){
   const a=i*tau/6;
   bar('viga',1,'Braço radial de transição estrutural',[3200*Math.cos(a),4800,3200*Math.sin(a)],[13500*Math.cos(a),6200,13500*Math.sin(a)],900,850,{color:'#dfdcd2'});
  }
  // Cálice em revolução, faixa de vidro inclinada a 40° e calota de cobertura
  box('funil',3,'Cálice em concreto branco do museu',0,5500,0,49200,8400,49200,{color:'#ece9df'});
  box('anel',3,'Faixa panorâmica contínua de vidro',0,11500,0,48600,2650,48600,{color:'#698996'});
  for(let i=0;i<36;i++){
   const a=i*tau/36;
   pole(24100*Math.cos(a),11500,24100*Math.sin(a),110,2650,'aco');
  }
  box('disco',4,'Calota impermeabilizada de cobertura',0,14150,0,47800,780,47800,{color:'#e8e5dc'});

  // Rampa sinuosa vermelha em concreto aparente com guarda-corpos e apoios
  const ramp=t=>[(19200-7600*t)*Math.cos(-2.64+t*3.9)+16500,300+8800*t,(16200-4600*t)*Math.sin(-2.64+t*3.9)+9000];
  for(let i=0;i<36;i++){
   const a=ramp(i/36),c=ramp((i+1)/36);
   bar('modulo',2,'Passarela sinuosa vermelha',a,c,420,2450,{color:'#b84c42'});
   bar('modulo',3,'Guarda-corpo escultural da rampa',[a[0],a[1]+520,a[2]],[c[0],c[1]+520,c[2]],620,2650,{color:'#c7574c'});
   if(i>4&&i%9===0)pole(a[0],0,a[2],720,a[1],'pilar');
  }

  // Salão Central Circular de Exposições e Lounge Panorâmico na cota 11.200 mm (enquadrado por interiorView)
  // Nota: o topo do funil está em 13.900 mm, portanto acima do plano de corte cut = 11.200 + 1.520 = 12.720 mm.
  const floor=11200;
  box('disco',2,'Laje principal da galeria panorâmica',0,floor-180,0,43500,180,43500,{color:'#e3ded2'});
  box('hfMarmore',2,'Piso octogonal do salão central do MAC',0,floor-35,0,19500,35,19500);
  for(let i=0;i<6;i++){
   const a=i*tau/6,c=(i+1)*tau/6,r=11200;
   box('barraCircular',1,'Coluna interna do salão hexagonal',r*Math.cos(a),floor,r*Math.sin(a),680,2950,680,{color:'#ebe7dc'});
   if(i%2===0)bar('parede',3,'Painel museográfico suspenso',[r*.88*Math.cos(a),floor,r*.88*Math.sin(a)],[r*.88*Math.cos(c),floor,r*.88*Math.sin(c)],2300,140,{color:'#f2efe6'});
  }
  box('hfTapete',2,'Tapete circular do salão de arte',0,floor,0,9200,18,8600);
  item('hfSofa',-2400,floor,-1900,0,1);
  item('hfSofa',2400,floor,-1900,0,1);
  item('hfSofaMod',-4500,floor,100,90,.94);
  item('hfPoltrona',0,floor,2100,180,.96);
  item('hfPoltrona',-2200,floor,2000,155,.95);
  item('hfPoltrona',2200,floor,2000,-155,.95);
  item('hfMesaVidro',-1900,floor,0,0,.95);
  item('hfCentroCirc',1900,floor,0,0,.92);
  item('hfAparador',0,floor,-4200,0,1);
  item('hfEstante',-3800,floor,-3800,30,.92);
  item('hfEstante',3800,floor,-3800,-30,.92);
  item('hfMesa',5100,floor,200,90,.92);
  for(const a of [-1,1]){
   item('hfCadeira',5100+a*760,floor,200,a>0?90:-90,.9);
   item('hfCadeira',5100,floor,200+a*920,a>0?180:0,.9);
  }
  item('hfPalmeira',-5800,floor,3100,0,.95);
  item('hfPlanta',5800,floor,3100,0,.95);
  item('hfSamambaia',0,floor,4300,0,.9);
  return;
 }

 if(id==='metz'){
  slab(0,-350,0,w,d,0,'radier',350);
  box('hfGranito',0,'Esplanada de acesso do Centre Pompidou-Metz',0,-120,0,w*.92,120,d*.92);
  // Fachada envidraçada perimetral do grande átrio sob a cobertura de madeira
  for(const s of [-1,1]){
   screen(0,0,s*22000,44000,5200,32,{label:'Cortina de vidro do Grande Fórum'});
   screen(s*22000,0,0,44000,5200,32,{angle:90,label:'Fechamento envidraçado lateral do Fórum'});
  }
  // Três tubos expositivos em balanço que perfuram a cobertura hexagonal
  for(let i=0;i<3;i++){
   const angle=i*61-25,y=5400+i*5800,rad=angle*Math.PI/180,len=w*.74;
   for(const s of [-1,1]){
    const px=Math.cos(rad)*s*18500,pz=-Math.sin(rad)*s*18500;
    pole(px,0,pz,1100,y,'pilar');
   }
   box('modulo',3,'Galeria tubular em balanço '+(i+1),0,y,0,len,4650,11300,{ry:angle,color:'#d8d6ca'});
   for(const s of [-1,1]){
    const wx=Math.cos(rad)*s*(len/2+40),wz=-Math.sin(rad)*s*(len/2+40);
    screen(wx,y+280,wz,10800,4100,40,{angle:angle+90,label:'Mirante panorâmico da galeria tubular'});
   }
  }
  // Cobertura em malha hexagonal de madeira laminada colada e membrana PTFE
  const knots=(a,r)=>[w*.51*r*Math.cos(a),23500+9000*Math.sin(3*a)*r*r+3800*(1-r),d*.52*r*Math.sin(a)];
  for(let i=0;i<48;i++)for(let j=1;j<=7;j++){
   const a=i*tau/48,c=(i+1)*tau/48,r=j/7;
   bar('vigaMad',4,'Corda anelar da trama de madeira',knots(a,r),knots(c,r),340,390);
   bar('vigaMad',4,'Viga diagonal hexagonal de madeira',knots(a,(j-1)/7),knots(c,r),390,450);
   bar('vigaMad',4,'Viga contra-diagonal da cobertura',knots(c,(j-1)/7),knots(a,r),360,410);
   bar('telha',4,'Membrana translúcida de fibra de vidro',knots(a,r-.065),knots(c,r-.065),170,Math.min(w,d)*.074,{color:'#e3dcc4'});
  }
  // Mastro metálico central de 77 m e anel de tracionamento
  pole(0,0,0,850,65500,'aco');
  ringBeam('aco',4,'Anel de coroamento do mastro central',3800,3800,27300,480,450,24);

  // Grande Foyer, Livraria de Arte & Café do Museu no térreo (cota 120 mm, enquadrado por interiorView)
  const cx=-8800,cz=8200,floor=120;
  box('hfPorcelanato',2,'Piso de porcelanato acetinado do Fórum',cx,0,cz,16800,floor,12200);
  box('hfTapete',2,'Tapete do lounge do foyer Pompidou-Metz',cx-2800,floor,cz-800,6200,18,4600);
  screen(cx,floor,cz-5800,15800,2600,130,{mat:'hfCedro',label:'Painel curvo de recepção e livraria'});
  item('hfSofa',cx-2800,floor,cz-2300,0,1);
  item('hfSofaMod',cx-4900,floor,cz-350,90,.94);
  item('hfPoltrona',cx-600,floor,cz-1150,-70,.95);
  item('hfPoltrona',cx-600,floor,cz+550,-110,.95);
  item('hfCentro',cx-2700,floor,cz-450,0,.94);
  item('hfMesaVidro',cx-2700,floor,cz+1150,0,.88);
  item('hfAparador',cx-2800,floor,cz+3800,180,.96);
  for(let k=-2;k<=2;k++)item('hfEstante',cx+k*2300,floor,cz-5200,0,.94);
  for(const [tx,tz] of [[cx+2900,cz-1800],[cx+2900,cz+1700]]){
   item('hfMesa',tx,floor,tz,0,.92);
   for(const a of [-1,1]){
    item('hfCadeira',tx+a*920,floor,tz,a>0?90:-90,.9);
    item('hfCadeira',tx,floor,tz+a*780,a>0?180:0,.9);
   }
  }
  item('hfEscrivaninha',cx+6100,floor,cz-100,90,.92);
  item('hfCadeira',cx+5200,floor,cz-100,-90,.9);
  item('hfPalmeira',cx-6800,floor,cz-4200,0,.96);
  item('hfPalmeira',cx+6800,floor,cz+4200,0,.96);
  item('hfPlanta',cx-6800,floor,cz+4200,0,.94);
  item('hfSamambaia',cx+6800,floor,cz-4200,0,.9);
  return;
 }

 // Seattle Central Library (OMA / Rem Koolhaas): 5 plataformas deslocadas envoltas em malha diagrid sísmica
 const profile=[[-4500,1000,.83,.81],[1500,-3200,.98,.91],[-6200,1800,.78,.75],[3300,3200,.92,.86],[0,-4400,.67,.72]];
 slab(0,-350,0,w,d,0,'radier',350);
 const corners=([x,z,sx,sz])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,c])=>[x+a*w*sx/2,z+c*d*sz/2]);
 for(let j=0;j<profile.length;j++){
  const [x,z,sx,sz]=profile[j],y=j*8100;
  slab(x,y,z,w*sx,d*sz,j===4?4:2,'laje',240);
  if(j<4){
   for(const s of [-1,1])pole(x+s*w*sx*.28,y+240,z,850,7860,'pilar');
   const [nx,nz]=profile[j+1];
   bar('modulo',2,'Escada rolante amarela entre plataformas',[x-2400,y+240,z-2200],[nx+2400,y+8100,nz+2200],620,1650,{color:'#d1c64b'});
  }
  if(j===4)break;
  const low=corners(profile[j]),hi=corners(profile[j+1]);
  for(let face=0;face<4;face++){
   const f=(t,u)=>{const a=low[face],c=low[(face+1)%4],e=hi[face],g=hi[(face+1)%4];return [0,1].map(k=>(a[k]*(1-t)+c[k]*t)*(1-u)+(e[k]*(1-t)+g[k]*t)*u)};
   for(let i=0;i<12;i++){
    for(const swap of [0,1]){
     const a=f((i+swap)/12,0),c=f((i+1-swap)/12,1);
     bar('aco',3,'Malha diagrid sísmica de aço',[a[0],y,a[1]],[c[0],y+8100,c[1]],280,210,{color:'#7b8d95'});
    }
    const a=f((i+.5)/12,0),c=f((i+.5)/12,1);
    bar('modulo',3,'Painel losangular envidraçado',[a[0],y+150,a[1]],[c[0],y+7950,c[1]],130,Math.hypot(low[face][0]-low[(face+1)%4][0],low[face][1]-low[(face+1)%4][1])/12*.91,{color:'#95b6bf'});
   }
  }
 }

 // Salão "Living Room", Câmara de Leitura e Espiral de Livros na Plataforma 2 (cota 8.380 mm, enquadrado por interiorView)
 const [lx,lz]=profile[1],floor=8380;
 box('hfCarvalho',2,'Assoalho de madeira do Living Room',lx,8340,lz,21000,40,15200);
 box('hfTapete',2,'Tapete botânico do Living Room',lx-3400,floor,lz-900,7200,18,5200);
 item('hfSofa',lx-3600,floor,lz-2500,0,1);
 item('hfSofa',lx-1100,floor,lz-2500,0,.96);
 item('hfSofaMod',lx-5700,floor,lz-500,90,.95);
 item('hfPoltrona',lx-3600,floor,lz+1100,180,.95);
 item('hfPoltrona',lx-1300,floor,lz+1100,165,.95);
 item('hfCentro',lx-3600,floor,lz-700,0,.95);
 item('hfMesaVidro',lx-1200,floor,lz-700,0,.92);
 item('hfAparador',lx-2500,floor,lz+3600,180,.96);
 for(let k=-3;k<=3;k++)item('hfEstante',lx+k*2300,floor,lz-5600,0,.96);
 for(const [tx,tz] of [[lx+3600,lz-2200],[lx+3600,lz+1500]]){
  item('hfMesa',tx,floor,tz,0,.94);
  for(const a of [-1,1]){
   item('hfCadeira',tx+a*940,floor,tz,a>0?90:-90,.9);
   item('hfCadeira',tx,floor,tz+a*780,a>0?180:0,.9);
  }
 }
 for(const sz of [-2400,0,2400]){
  item('hfEscrivaninha',lx+7200,floor,lz+sz,90,.92);
  item('hfCadeira',lx+6300,floor,lz+sz,-90,.9);
 }
 item('hfPalmeira',lx-8200,floor,lz-4800,0,.96);
 item('hfPalmeira',lx+8200,floor,lz+4800,0,.96);
 item('hfPlanta',lx-8200,floor,lz+4800,0,.94);
 item('hfSamambaia',lx+8200,floor,lz-4800,0,.92);
 item('hfEspada',lx+600,floor,lz+3800,0,.9);
}
