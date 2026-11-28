"""Renderiza as vistas com a malha, as instâncias e os shaders da página, via OpenGL local."""
import base64
import io
import json
import subprocess
import sys
from pathlib import Path
import moderngl as mg
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'saida'
OUT.mkdir(exist_ok=True)
data_file='obra-amostras.mjs' if '--amostras' in sys.argv else 'obra-dados.mjs'
data=json.loads(subprocess.check_output(['node',str(ROOT/'qa'/data_file)]))
ctx=mg.create_standalone_context()
def shader(s):
    return '#version 330\n'+s.replace('precision highp float;','').replace('highp sampler','sampler')
prog=ctx.program(vertex_shader=shader(data['vertex']),fragment_shader=shader(data['fragment']))
texture=ctx.texture_array((64,64,data['layers']),1,base64.b64decode(data['texture']))
texture.build_mipmaps();texture.use(location=0);prog['albedos'].value=0
if 'photo' in prog:prog['photo'].value=1
if 'realTex' in prog:prog['realTex'].value=2
loft=json.loads((ROOT/'obra-live/colecao/loft-dados.json').read_text(encoding='utf8'))
im=Image.open(io.BytesIO(base64.b64decode(loft['atlas'].split(',')[1]))).convert('RGBA')
atlas=ctx.texture(im.size,4,im.tobytes());atlas.build_mipmaps();atlas.use(3);prog['loftAtlas'].value=3
shadow=ctx.depth_texture((1536,1536));shadow.compare_func='';shadow.repeat_x=False;shadow.repeat_y=False
shadow.filter=(mg.NEAREST,mg.NEAREST);sun_fbo=ctx.framebuffer(depth_attachment=shadow)
prog['sunMap'].value=4
del loft
furniture=json.loads((ROOT/'obra-live/colecao/moveis-cc0.json').read_text(encoding='utf8'))
furniture_textures=[]
for unit,field,name in [(5,'atlas','furnitureAtlas'),(6,'detail','furnitureDetail')]:
    image=Image.open(io.BytesIO(base64.b64decode(furniture[field].split(',')[1]))).convert('RGB')
    tex=ctx.texture(image.size,3,image.tobytes());tex.build_mipmaps();tex.use(unit)
    prog[name].value=unit;furniture_textures.append(tex)
del furniture
attrs=['center','ex','ey','ez','blueprint','natural','meta','profile']
geom={s:ctx.buffer(np.asarray(v,'f4').tobytes()) for s,v in data['meshes'].items()}
ctx.enable(mg.DEPTH_TEST|mg.CULL_FACE|mg.BLEND)
ctx.blend_func=mg.SRC_ALPHA,mg.ONE_MINUS_SRC_ALPHA
def objects(scene):
    groups=[]
    for b in scene['batches']:
        inst=ctx.buffer(np.asarray(b['instances'],'f4').tobytes())
        vao=ctx.vertex_array(prog,[(geom[b['shape']],'3f 3f 2f','pos','normal','tex'),(inst,'3f 3f 3f 3f 3f 3f 3f 3f /i',*attrs)])
        groups.append((vao,inst,len(b['instances'])//24,b['glass'],b['texture']))
    return groups
def draw(fbo,groups,state,sun=None):
    fbo.use()
    fbo.depth_mask=True
    fbo.clear(.92,.951,.964,1.)
    uniforms=dict(build=6.1,explode=0.,colors=0.,environment=1.,cut=10000.,roomClip=[0.,0.,0.,0.])
    uniforms.update(state)
    def set_uniforms(values):
        for k,v in values.items():prog[k].value=tuple(v) if isinstance(v,list) else v
    def paint(target,depth_only=False):
        for vao,_,n,glass,layer in groups:
            if depth_only and glass:continue
            if layer in (-3,-5,-6):ctx.disable(mg.CULL_FACE)
            else:ctx.enable(mg.CULL_FACE)
            prog['layer'].value=float(layer)
            target.depth_mask=not glass
            vao.render(instances=n)
    prog['hasSun'].value=0
    if sun:
        atlas.use(4);sun_fbo.use();sun_fbo.depth_mask=True;sun_fbo.clear(depth=1.)
        set_uniforms({**uniforms,**sun['cam']})
        set_uniforms({k:v for k,v in sun.items() if k!='cam'})
        paint(sun_fbo,True);shadow.use(4);prog['hasSun'].value=1
    fbo.use();set_uniforms(uniforms);paint(fbo)
    fbo.depth_mask=True
    return Image.frombytes('RGB',fbo.size,fbo.read(components=3)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
def font(sz):
    return ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',sz)
def samples():
    fbo=ctx.simple_framebuffer((132,132)); icons={}
    for scene,cam in zip(data['scenes'],data['shots']):
        groups=objects(scene)
        img=draw(fbo,groups,{**cam,'colors':1.,'environment':0.})
        fp=io.BytesIO();img.resize((72,72),Image.Resampling.LANCZOS).save(fp,format='WEBP',quality=84)
        icons[scene['id']]='data:image/webp;base64,'+base64.b64encode(fp.getvalue()).decode()
        for vao,inst,*_ in groups:vao.release();inst.release()
    (ROOT/'obra-live/icones-materiais.mjs').write_text('export default '+json.dumps(icons),encoding='utf8')
def thumbs():
    fbo=ctx.simple_framebuffer((432,320)); previews={}
    sheet=Image.new('RGB',(1080,((len(data['scenes'])+2)//3)*136),'#f5f8f8'); draw_sheet=ImageDraw.Draw(sheet)
    collection=Image.new('RGB',(1250,10*185),'#f5f8f8'); labels=ImageDraw.Draw(collection)
    interiors=Image.new('RGB',(1030,5*318),'#f5f8f8'); interior_labels=ImageDraw.Draw(interiors); room_index=0
    bld_interiors=Image.new('RGB',(1030,5*318),'#f5f8f8'); bld_labels=ImageDraw.Draw(bld_interiors); bld_index=0
    pub_interiors=Image.new('RGB',(1030,10*318),'#f5f8f8'); pub_labels=ImageDraw.Draw(pub_interiors); pub_index=0
    stu_interiors=Image.new('RGB',(1030,11*318),'#f5f8f8'); stu_labels=ImageDraw.Draw(stu_interiors); stu_index=0
    for i,(s,cam) in enumerate(zip(data['scenes'],data['shots'])):
        groups=objects(s)
        preview=s['interior'] if s['category']=='Interiores' else cam
        img=draw(fbo,groups,{**preview,'colors':1.},s['sun'])
        if s['id']=='varanda-ceramica':
            board=Image.new('RGB',(1200,345),'#f4f1eb')
            labels_board=ImageDraw.Draw(board)
            for col,(progress,title) in enumerate([(2.95,'Alvenaria vazada'),(4.98,'Ripamento'),(6.1,'Cobertura colonial')]):
                stage=draw(fbo,groups,{**cam,'build':progress,'colors':1.},s['sun'])
                board.paste(stage.resize((400,296),Image.Resampling.LANCZOS),(col*400,0))
                labels_board.text((col*400+18,303),title,font=font(20),fill='#314b3c')
            board.save(OUT/'varanda-construcao.jpg',quality=92)
        if s['category']=='Interiores':
            detail=ctx.simple_framebuffer((1350,1000))
            name='loft-mini-office' if s['id']=='mini-office' else s['id']
            draw(detail,groups,{**preview,'colors':1.},s['sun']).save(OUT/(name+'.jpg'),quality=94)
            if s.get('detail'):
                draw(detail,groups,{**s['detail'],'colors':1.},s['sun']).save(OUT/(name+'-detalhe.jpg'),quality=94)
            detail.release()
        out=io.BytesIO();img.save(out,format='WEBP',quality=82)
        previews[s['id']]='data:image/webp;base64,'+base64.b64encode(out.getvalue()).decode()
        x=i%3*360;y=i//3*136
        sheet.paste(img.resize((164,121),Image.Resampling.LANCZOS),(x,y+4))
        draw_sheet.text((x+171,y+49),s['name'],font=font(14),fill='#18384a')
        if 21<=i<61:
            cat,row=divmod(i-21,10);cx=cat*312;cy=row*185
            collection.paste(img.resize((225,153),Image.Resampling.LANCZOS),(cx+36,cy))
            labels.text((cx+10,cy+151),s['name'],font=font(17),fill='#18384a')
        if s['interior']:
            room=draw(fbo,groups,{**s['interior'],'colors':1.},s['sun'])
            cat_name=s.get('category','')
            if cat_name=='Casas':
                x=room_index%2*515;y=room_index//2*318;room_index+=1
                interiors.paste(room.resize((385,280),Image.Resampling.LANCZOS),(x+60,y))
                interior_labels.text((x+24,y+280),s['name'],font=font(20),fill='#18384a')
            elif cat_name=='Prédios e edifícios':
                x=bld_index%2*515;y=bld_index//2*318;bld_index+=1
                bld_interiors.paste(room.resize((385,280),Image.Resampling.LANCZOS),(x+60,y))
                bld_labels.text((x+24,y+280),s['name'],font=font(20),fill='#18384a')
            elif cat_name in ('Espaços públicos','Construções icônicas'):
                x=pub_index%2*515;y=pub_index//2*318;pub_index+=1
                pub_interiors.paste(room.resize((385,280),Image.Resampling.LANCZOS),(x+60,y))
                pub_labels.text((x+24,y+280),s['name'],font=font(20),fill='#18384a')
            elif not cat_name:
                x=stu_index%2*515;y=stu_index//2*318;stu_index+=1
                stu_interiors.paste(room.resize((385,280),Image.Resampling.LANCZOS),(x+60,y))
                stu_labels.text((x+24,y+280),s['name'],font=font(20),fill='#18384a')
        for vao,inst,*_ in groups:vao.release();inst.release()
    (ROOT/'obra-live/miniaturas.mjs').write_text('export default '+json.dumps(previews),encoding='utf8')
    sheet.save(OUT/'obras-prancha.jpg',quality=92)
    collection.save(OUT/'colecao-40.jpg',quality=92)
    interiors.save(OUT/'interiores-10.jpg',quality=92)
    bld_interiors.save(OUT/'interiores-edificios-10.jpg',quality=92)
    pub_interiors.save(OUT/'interiores-publicos-icones-20.jpg',quality=92)
    stu_interiors.save(OUT/'interiores-estudos-21.jpg',quality=92)
def film():
    groups=objects(data['scenes'][0]);fbo=ctx.simple_framebuffer((720,888))
    # Trilha procedural discreta com ataques espaçados sobre a montagem.
    audio='aevalsrc=0.09*sin(2*PI*146.83*t)+0.04*sin(2*PI*220*t)+0.13*exp(-4*mod(t\\,3.45))*sin(2*PI*440*t):s=48000:d=41.4,afade=t=in:d=1.8,afade=t=out:st=38.8:d=2.6'
    pending=OUT/'obra-montagem.render.mp4'
    proc=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','720x888','-r','60','-i','-','-f','lavfi','-i',audio,'-c:v','libx264','-preset','veryfast','-crf','20','-threads','3','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',str(pending)],stdin=subprocess.PIPE)
    try:
        for frame in data['film']:proc.stdin.write(draw(fbo,groups,frame).tobytes())
    finally:
        proc.stdin.close()
    if proc.wait():raise RuntimeError('FFmpeg falhou')
    pending.replace(OUT/'obra-montagem.mp4')
if __name__=='__main__':
    if '--amostras' in sys.argv:samples()
    else:thumbs()
    if '--filme' in sys.argv:film()

