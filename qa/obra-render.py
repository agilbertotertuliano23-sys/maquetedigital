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
attrs=['center','ex','ey','ez','blueprint','natural','meta']
geom={s:ctx.buffer(np.asarray(v,'f4').tobytes()) for s,v in data['meshes'].items()}
ctx.enable(mg.DEPTH_TEST|mg.CULL_FACE|mg.BLEND)
ctx.blend_func=mg.SRC_ALPHA,mg.ONE_MINUS_SRC_ALPHA
def objects(scene):
    groups=[]
    for b in scene['batches']:
        inst=ctx.buffer(np.asarray(b['instances'],'f4').tobytes())
        vao=ctx.vertex_array(prog,[(geom[b['shape']],'3f 3f 2f','pos','normal','tex'),(inst,'3f 3f 3f 3f 3f 3f 3f /i',*attrs)])
        groups.append((vao,inst,len(b['instances'])//21,b['glass'],b['texture']))
    return groups
def draw(fbo,groups,state):
    fbo.use()
    fbo.depth_mask=True
    fbo.clear(.92,.951,.964,1.)
    uniforms=dict(build=6.1,explode=0.,colors=0.,environment=1.,cut=10000.)
    uniforms.update(state)
    for k,v in uniforms.items():prog[k].value=tuple(v) if isinstance(v,list) else v
    for vao,_,n,glass,layer in groups:
        prog['layer'].value=float(layer)
        fbo.depth_mask=not glass
        vao.render(instances=n)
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
    for i,(s,cam) in enumerate(zip(data['scenes'],data['shots'])):
        groups=objects(s);img=draw(fbo,groups,{**cam,'colors':float(i>=21)})
        out=io.BytesIO();img.save(out,format='WEBP',quality=82)
        previews[s['id']]='data:image/webp;base64,'+base64.b64encode(out.getvalue()).decode()
        x=i%3*360;y=i//3*136
        sheet.paste(img.resize((164,121),Image.Resampling.LANCZOS),(x,y+4))
        draw_sheet.text((x+171,y+49),s['name'],font=font(14),fill='#18384a')
        if i>=21:
            cat,row=divmod(i-21,10);cx=cat*312;cy=row*185
            collection.paste(img.resize((225,153),Image.Resampling.LANCZOS),(cx+36,cy))
            labels.text((cx+10,cy+151),s['name'],font=font(17),fill='#18384a')
        if s['interior']:
            room=draw(fbo,groups,{**s['interior'],'colors':1.})
            x=room_index%2*515;y=room_index//2*318;room_index+=1
            interiors.paste(room.resize((385,280),Image.Resampling.LANCZOS),(x+60,y))
            interior_labels.text((x+24,y+280),s['name'],font=font(20),fill='#18384a')
        for vao,inst,*_ in groups:vao.release();inst.release()
    (ROOT/'obra-live/miniaturas.mjs').write_text('export default '+json.dumps(previews),encoding='utf8')
    sheet.save(OUT/'obras-prancha.jpg',quality=92)
    collection.save(OUT/'colecao-40.jpg',quality=92)
    interiors.save(OUT/'interiores-10.jpg',quality=92)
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

