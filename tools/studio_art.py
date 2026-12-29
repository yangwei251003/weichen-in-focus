"""Original studio objects for the portfolio. Blender 5.2 in background mode.
blender -b -t 6 -P tools/studio_art.py -- OUTPUT_DIRECTORY buddy 1240 18
The face is deliberately blank: the site projects its interactive features
using the screen reference points exported alongside the render.
"""
import bpy
from math import pi, cos, sin, radians, sqrt
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view
import sys, os, json
from pathlib import Path

out, target, width, samples = sys.argv[sys.argv.index('--')+1:]
out = Path(out)
out.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='CYCLES'
s.cycles.samples=int(samples)
s.cycles.use_denoising=True
s.cycles.max_bounces=6
s.cycles.transparent_max_bounces=6
s.render.film_transparent=True
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGBA'
s.render.resolution_x=s.render.resolution_y=int(width)
s.render.resolution_percentage=100
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.world=bpy.data.worlds.new('Soft daylight')
s.world.use_nodes=True
s.world.node_tree.nodes['Background'].inputs[0].default_value=(.76,.81,.96,1)
s.world.node_tree.nodes['Background'].inputs[1].default_value=.52
C=s.collection.objects
def mat(name,rgb,rough=.35,metal=0,coat=0,emit=0,glass=0):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF')
    for key,val in [('Base Color',(*rgb,1)),('Roughness',rough),('Metallic',metal),
                    ('Coat Weight',coat),('Coat Roughness',.17),('Emission Color',(*rgb,1)),
                    ('Emission Strength',emit),('Transmission Weight',glass)]:
        bs.inputs[key].default_value=val
    return m
ivory=mat('Porcelain',(.925,.887,.795),.28,.08,.3)
white=mat('Snow',(.995,.982,.95),.32,.08,.16)
ink=mat('Ink',(.018,.019,.022),.43,.26)
rubber=mat('Elastomer',(.009,.009,.011),.55)
pearl=mat('Brushed pearl',(.75,.695,.616),.31,.6)
grey=mat('Brushed smoke',(.29,.29,.29),.23,.76)
alloy=mat('Titanium',(.157,.155,.16),.21,.86)
silver=mat('Steel',(.6,.62,.62),.18,.96)
black=mat('Dark metal',(.035,.033,.034),.24,.74,.26)
copper=mat('Copper',(.92,.365,.092),.255,.82)
brass=mat('Champagne',(.98,.6,.26),.23,.82)
red=mat('Vermilion',(1,.073,.004),.29,.22,.35)
mandarin=mat('Tangerine',(1,.184,.012),.245,.18,.34)
amber=mat('Acrylic',(1,.112,.002),.175,.13,.45,.06,.18)
glass=mat('Screen',(.004,.008,.012),.235,.42,.16)
light=mat('Amber LED',(1,.18,.008),.18,.15,.3,2.7)
lit=mat('Warm LED',(1,.74,.36),.23,.18,.32,6)
jade=mat('Sea green',(.022,.35,.29),.32,.26,.45)
green=mat('Solder mask',(.009,.175,.149),.38,.26,.26)
def root(name,loc=(0,0,0),rot=(0,0,0),parent=None):
    o=bpy.data.objects.new(name,None);C.link(o)
    o.parent=parent;o.location=loc;o.rotation_euler=tuple(radians(a) for a in rot)
    return o
def done(o,m,parent,rot=(0,0,0)):
    if m:o.data.materials.append(m)
    o.parent=parent
    o.rotation_euler=tuple(radians(a) for a in rot)
    return o
def bevel(o,b,steps=5):
    if b:
        a=o.modifiers.new('Fillet','BEVEL')
        a.width=b;a.segments=steps;a.limit_method='ANGLE';a.angle_limit=.4
        a.harden_normals=True
        o.modifiers.new('Weighted normal','WEIGHTED_NORMAL')
    return o
def box(p,pt,size,m,b=.0,r=(0,0,0),steps=6):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pt)
    o=bpy.context.object
    for a in o.data.vertices:
        a.co.x*=size[0];a.co.y*=size[1];a.co.z*=size[2]
    return done(bevel(o,b,steps),m,p,r)
def cyl(p,pt,rad,h,m,b=.0,r=(0,0,0),segments=72):
    bpy.ops.mesh.primitive_cylinder_add(vertices=segments,radius=rad,depth=h,location=pt)
    o=bpy.context.object
    return done(bevel(o,b),m,p,r)
def ball(p,pt,size,m,r=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=54,ring_count=32,radius=1,location=pt)
    o=bpy.context.object
    o.scale=size if isinstance(size,tuple) else (size,)*3
    for f in o.data.polygons:f.use_smooth=True
    return done(o,m,p,r)
def ring(p,pt,rad,wire,m,r=(0,0,0),segments=84):
    bpy.ops.mesh.primitive_torus_add(major_radius=rad,minor_radius=wire,major_segments=segments,minor_segments=15,location=pt)
    o=bpy.context.object
    for f in o.data.polygons:f.use_smooth=True
    return done(o,m,p,r)
def bar(p,a,b,rad,m,edge=.0,n=48):
    d=Vector(b)-Vector(a)
    o=cyl(p,(Vector(a)+Vector(b))*.5,rad,d.length,m,edge,segments=n)
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    return o
def line(p,pts,rad,m,smooth=False):
    c=bpy.data.curves.new('Filament','CURVE')
    c.dimensions='3D';c.resolution_u=24;c.bevel_depth=rad;c.bevel_resolution=4
    if smooth:
        spl=c.splines.new('BEZIER');spl.bezier_points.add(len(pts)-1)
        for a,v in zip(spl.bezier_points,pts):
            a.co=v;a.handle_left_type=a.handle_right_type='AUTO'
    else:
        spl=c.splines.new('POLY');spl.points.add(len(pts)-1)
        for a,v in zip(spl.points,pts):a.co=(*v,1)
    o=bpy.data.objects.new('Filament',c);C.link(o)
    return done(o,m,p)
def solid(p,verts,faces,m,name='Shell',smooth=True):
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
    for f in mesh.polygons:f.use_smooth=smooth
    o=bpy.data.objects.new(name,mesh);C.link(o)
    return done(o,m,p)
def shell(p,profiles,m):
    # Cross sections along local depth, interpolating the screen and casing.
    points=[];faces=[];n=96
    for y,w,h,r in profiles:
        for corner in range(4):
            ax=1 if corner in [0,3] else -1
            az=1 if corner in [0,1] else -1
            for j in range(n//4):
                ang=(corner+j/(n//4-1))*pi/2
                points.append(((w/2-r)*ax+r*cos(ang),y,(h/2-r)*az+r*sin(ang)))
    for j in range(len(profiles)-1):
        for i in range(n):
            a=j*n+i;b=j*n+(i+1)%n
            faces.append((a,b,b+n,a+n))
    # Boundary normals point outwards with the back first.
    faces+=[tuple(reversed(range(n))),tuple(range(len(points)-n,len(points)))]
    o=solid(p,points,faces,m)
    return o
def spin(p,profile,m,sx=1,sy=1,n=96):
    points=[];faces=[]
    for z,rad in profile:
        points.extend([(sx*rad*cos(i*2*pi/n),sy*rad*sin(i*2*pi/n),z) for i in range(n)])
    for j in range(len(profile)-1):
        for i in range(n):
            a=j*n+i;b=j*n+(i+1)%n
            faces.append((a,b,b+n,a+n))
    faces+=[tuple(reversed(range(n))),tuple(range(len(points)-n,len(points)))]
    return solid(p,points,faces,m)
def label(p,pt,txt,size,m,r=(90,0,0),extr=.001,weight=0):
    c=bpy.data.curves.new('Legend','FONT')
    c.body=txt;c.align_x='CENTER';c.align_y='CENTER';c.extrude=extr;c.size=size
    c.offset=weight
    if font:c.font=font
    o=bpy.data.objects.new(txt,c);C.link(o);o.location=pt
    return done(o,m,p,r)
def cross(p,x,y,z,r,m):
    for j in range(4):box(p,(x,y-j*.0005,z),(r,.017,r*.152),m,.007,(0,45*j,0))
def bolt(p,pt,rad):
    x,y,z=pt
    cyl(p,pt,rad,.024,alloy,.007,(90,0,0),32)
    box(p,(x,y-.014,z),(rad*1.4,.008,rad*.3),rubber,.003,(0,-40,0))
font_path=Path(os.getenv('WINDIR','/nonexistent'))/'Fonts'/'arialbd.ttf'
font=bpy.data.fonts.load(str(font_path)) if font_path.exists() else None
def area(pt,aim,power,size,color,stretch=1):
    d=bpy.data.lights.new('Softbox','AREA');d.energy=power;d.color=color
    d.shape='RECTANGLE';d.size=size;d.size_y=size*stretch
    o=bpy.data.objects.new('Softbox',d);C.link(o)
    o.location=pt;o.rotation_euler=(Vector(aim)-Vector(pt)).to_track_quat('-Z','Y').to_euler()
def camera(eye,aim,scale):
    global cam
    data=bpy.data.cameras.new('Ortho')
    cam=bpy.data.objects.new('Studio',data);C.link(cam);cam.location=eye
    cam.rotation_euler=(Vector(aim)-Vector(eye)).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO';cam.data.ortho_scale=scale;s.camera=cam
def project(p,pt):
    co=world_to_camera_view(s,cam,p.matrix_world @ Vector(pt))
    return [round(co.x*1000,3),round((1-co.y)*1000,3)]
def studio():
    area((-5,-5,8),(0,0,.5),875,4.9,(1,.9,.78),.6)
    area((5,-2,3),(0,0,1),365,2.5,(.85,.93,1),2)
    area((3,4,5),(0,0,1),970,4,(1,.75,.55),.35)
    area((-4,2,-1),(-1,0,0),230,2.7,(1,.39,.13),1.2)
    area((0,-3,-4),(0,0,-1),108,4.2,(1,.79,.64),1.2)
def buddy():
    camera((5.25,-18,4),(-.23,0,.18),6.28)
    torso=root('Cabin',(.05,.04,-.93),(-6,-9,-7))
    spin(torso,[(-.91,.15),(-.89,.33),(-.83,.44),(-.72,.62),(-.58,.78),(-.46,.84),(-.34,.872),(-.16,.865),(.19,.77),(.36,.69),(.48,.57),(.56,.42),(.58,.29)],ivory,1.02,.91)
    spin(torso,[(-.91,.26),(-.86,.44),(-.76,.596),(-.695,.675),(-.666,.705),(-.634,.709)],black,1.024,.93)
    ring(torso,(0,0,-.72),.64,.046,mandarin).scale.y=.92
    cyl(torso,(0,0,.5),.53,.3,black,.06)
    cyl(torso,(0,0,.60),.505,.088,red,.032)
    cyl(torso,(0,0,.71),.403,.12,silver,.052)
    # Raised aluminium chest badge, enamel lettering and status lamps.
    plate=root('Badge',(0,-.743,-.105),(-13,0,0),torso)
    box(plate,(0,0,0),(.935,.116,.575),pearl,.056)
    box(plate,(0,-.06,0),(.88,.045,.523),red,.022)
    label(plate,(.004,-.087,.02),'AI',.528,white,extr=.008,weight=.003)
    for x in [-.374,.374]:
        bolt(plate,(x,-.084,-.185),.024)
    for i in range(5):
        box(torso,((i-2)*.094,-.779,-.49),(.056,.044,.079),light if i<3 else grey,.018,(13,0,0))
    # One upturned palm, one relaxed hand. Each link has a ball hinge.
    for side in (-1,1):
        left=side<0
        shoulder=Vector((side*.75,0,.19))
        elbow=Vector((-1.36,-.16,-.19) if left else (1.21,-.045,-.15))
        wrist=Vector((-1.81,-.60,.26) if left else (1.45,-.285,-.74))
        ball(torso,shoulder,.313,alloy)
        v=(elbow-shoulder).normalized()
        bar(torso,shoulder,elbow,.218,rubber,.08)
        bar(torso,shoulder+v*.15,elbow-v*.056,.267,ivory,.102)
        bar(torso,shoulder+v*.16,shoulder+v*.23,.27,mandarin,.019)
        ball(torso,elbow,.214,alloy)
        v=(wrist-elbow).normalized()
        bar(torso,elbow,wrist,.162,rubber,.03)
        bar(torso,elbow+v*.088,wrist-v*.066,.254,white,.11)
        bar(torso,wrist-v*.226,wrist-v*.147,.256,red,.017)
        bar(torso,wrist-v*.116,wrist-v*.024,.215,black,.02)
        ball(torso,wrist,.178,grey)
        if left:
            palm=root('Palm',wrist,(-9,4,14),torso)
            ball(palm,(-.116,0,.107),(.362,.313,.152),ink)
            ball(palm,(-.135,.015,.158),(.382,.315,.118),ivory)
            for i in range(4):
                j=(i-1.5)
                a=Vector((-.28,j*.135,.13));b=Vector((-.53+abs(j)*.05,j*.158,.17));c=Vector((-.69+abs(j)*.05,j*.167,.28))
                bar(palm,a,b,.089,ivory,.052);ball(palm,b,.067,black);bar(palm,b,c,.081,white,.074)
            bar(palm,(.046,-.156,.129),(-.109,-.367,.315),.115,white,.075)
            ball(palm,(-.106,-.368,.301),.105,white)
        else:
            palm=root('Relaxed',wrist,(0,-22,9),torso)
            ball(palm,(0,0,-.181),(.215,.259,.248),ivory)
            for i in range(4):
                j=i-1.5
                bar(palm,(.06,j*.11,-.23),(-.083,j*.117,-.51+abs(j)*.048),.083,black,.074)
            bar(palm,(-.038,-.15,-.11),(-.24,-.23,-.332),.1,alloy,.072)
    for k in [-1,1]:
        hip=Vector((k*.397,.041,-.684))
        foot=Vector((k*.65,-.14 if k<0 else .36,-1.29 if k<0 else -1.12))
        bar(torso,hip,foot,.212,alloy,.055)
        ball(torso,hip,.284,black)
        boot=root('Boot',foot,(-19 if k<0 else 25,-k*18,k*8),torso)
        ball(boot,(0,-.076,0),(.342,.447,.41),ivory)
        ball(boot,(0,-.126,-.207),(.341,.44,.217),red)
        ball(boot,(0,-.121,-.25),(.331,.404,.211),ink)
        for j in range(3):
            box(boot,(k*.316,-.14+j*.085,.007),(.019,.046,.082),black,.009,(0,0,0))
    frame=int(target.split('-')[1]) if '-' in target else 0
    t=frame/6
    head=root('Aperture',(-.069*t,-.036*t,1.095-.044*t),(-5+14*t,-8+1.5*t,-8-17*t))
    shell(head,[(1.183,.72,.52,.22),(1.152,1.6,1.09,.49),(1.004,2.36,1.72,.71),(.812,2.85,2.072,.91),(.56,3.22,2.332,.977),(.288,3.415,2.478,1.01),(-.01,3.49,2.51,1.024),(-.193,3.49,2.508,1.011),(-.4,3.435,2.47,.99),(-.591,3.355,2.423,.967),(-.771,3.242,2.34,.95),(-.889,3.125,2.231,.894),(-.963,3.0,2.117,.829),(-1.015,2.887,1.989,.788),(-1.02,2.758,1.845,.714)],ivory)
    shell(head,[(-.988,2.969,2.095,.834),(-1.016,2.946,2.063,.832),(-1.046,2.876,1.991,.791),(-1.047,2.798,1.91,.77)],alloy)
    shell(head,[(-1.021,2.911,2.028,.812),(-1.069,2.81,1.924,.77),(-1.072,2.71,1.814,.736)],rubber)
    shell(head,[(-1.055,2.827,1.945,.79),(-1.112,2.767,1.888,.764),(-1.169,2.655,1.767,.696),(-1.221,2.456,1.627,.657),(-1.25,2.234,1.478,.608),(-1.276,1.884,1.222,.51),(-1.297,1.327,.89,.38),(-1.305,.45,.32,.14)],glass)
    # Seam behind face bezel and a small camera.
    shell(head,[(-.305,3.473,2.503,1.02),(-.326,3.468,2.497,1.015),(-.335,3.447,2.473,1.01)],grey)
    for k in (-1,1):
        for x,rad,h,m,b in [(1.637,.738,.212,rubber,.085),(1.759,.68,.205,grey,.046),(1.88,.661,.254,red,.084),(1.989,.567,.074,amber,.036),(2.038,.45,.081,ivory,.036),(2.088,.349,.035,grey,.011),(2.107,.317,.034,black,.013)]:
            cyl(head,(k*x,.04,-.007),rad,h,m,b,(0,90,0))
        ring(head,(k*2.126,.04,-.007),.254,.021,light,(0,90,0))
        for j in range(4):
            box(head,(k*2.134,.04,-.007),(.018,.332,.063),mandarin,.007,(45*j,0,0))
        for j in range(5):
            ball(head,(k*(1.39+.009*(2-j)**2),-.697,.68-.075*j),(.032,.052,.044),black)
    # Antenna with concentric ferrules.
    b=Vector((.8,.22,1.165));end=Vector((1.027,.24,1.87));d=(end-b).normalized()
    bar(head,b-d*.081,end,.054,alloy,.01)
    bar(head,b-d*.127,b+d*.162,.155,black,.035)
    bar(head,b+d*.058,b+d*.118,.164,mandarin,.015)
    bar(head,b+d*.134,b+d*.208,.092,silver,.018)
    ball(head,end,.192,amber)
    ball(head,end,.128,light)
    s.view_layers[0].update()
    refs={k:project(head,v) for k,v in {
        'origin':(0,-1.306,0),'x':(1,-1.306,0),'z':(0,-1.306,1),
        'led':end,'ear':(2.133,.04,-.007)
    }.items()}
    refs['palm']=project(torso,(-2.11,-.60,.535))
    print('SCREEN',json.dumps(refs))
    (out/(target+'.json')).write_text(json.dumps(refs,indent=2))
def solar():
    camera((4.4,-10,5.2),(0,0,.12),3.87)
    p=root('PV')
    blue=mat('Monocrystalline',(.012,.065,.29),.24,.45,.33)
    sky=mat('PV highlight',(.018,.135,.46),.26,.47,.16)
    box(p,(0,0,-.96),(2.02,1.39,.18),alloy,.08)
    box(p,(0,0,-.836),(1.99,1.37,.139),ivory,.055)
    for k in (-1,1):
        bar(p,(k*.69,-.44,-.794),(k*.69,.238,.26),.101,pearl,.018)
        bar(p,(k*.69,.41,-.818),(k*.69,.238,.26),.091,grey,.018)
        cyl(p,(k*.69,0,0),.19,.23,red,.04,(0,90,0))
    panel=root('Panel',(0,-.14,.057),(52,0,0),p)
    box(panel,(0,0,0),(2.82,1.98,.179),ivory,.07)
    box(panel,(0,0,.07),(2.706,1.843,.071),alloy,.031)
    for i in range(6):
        for j in range(4):
            x=(i-2.5)*.435;y=(j-1.5)*.442
            box(panel,(x,y,.119),(.411,.422,.042),sky if i+j>5 else blue,.02)
            for k in (-1,1):
                box(panel,(x+k*.082,y,.141),(.008,.415,.002),pearl)
    sun=root('Sun',(.97,.23,1.182),(78,0,9),p)
    ball(sun,(0,0,0),(.344,.344,.189),mandarin)
    for k in range(10):
        a=k*pi/5
        bar(sun,(.422*cos(a),.422*sin(a),0),(.55*cos(a),.55*sin(a),0),.043,mandarin,.036)

def board():
    camera((-3,-9,5),(0,0,.08),4.02)
    p=root('Board',(0,0,0),(23,-7,-11))
    box(p,(0,0,.0),(2.96,2.37,.132),green,.06)
    for k in [-1,1]:
        for j in [-1,1]:
            ring(p,(k*1.32,j*1.026,.07),.091,.025,brass)
            cyl(p,(k*1.32,j*1.026,.068),.067,.013,ink)
        box(p,(0,k*.948,.17),(2.26,.24,.223),ink,.022)
        for j in range(12):
            i=(j-5.5)*.189
            box(p,(i,k*.948,.318),(.064,.065,.352),brass,.012)
            line(p,[(i,k*.924,.069),(i,k*.69,.069),(i*.76,k*.51,.069),(i*.76,k*.37,.069)],.013,mandarin if j%5==1 else jade)
    chip=root('MCU',(-.047,0,.143),(0,0,0),p)
    box(chip,(0,0,.07),(1.132,1.122,.256),ink,.048)
    for k in range(4):
        row=root('Pads',(0,0,0),(0,0,k*90),chip)
        for j in range(10):
            x=(j-4.5)*.094
            line(row,[(x,-.54,.036),(x,-.589,.036),(x,-.64,-.032),(x,-.71,-.032)],.024,silver)
    cyl(chip,(-.444,-.448,.20),.044,.012,white)
    label(chip,(0,.016,.205),'MCU',.337,white,(0,0,0))
    box(p,(-1.28,0,.229),(.569,.788,.38),silver,.07)
    box(p,(-1.572,0,.222),(.022,.628,.231),ink,.011)
    box(p,(-1.587,0,.211),(.028,.452,.062),mandarin,.011)
    for j in range(3):
        box(p,(.852,j*.219-.2,.151),(.16,.084,.157),pearl,.016)
    for j in range(2):
        y=.395-j*.776
        box(p,(1.12,y,.162),(.421,.426,.193),silver,.033)
        cyl(p,(1.12,y,.304),.16,.176,red if j==0 else ivory,.033)
    for j in range(4):
        box(p,(-.901,.534-j*.311,.158),(.187,.143,.131),light if j%2 else lit,.032)

def scope():
    camera((4.88,-10,4.52),(0,0,.06),4.07)
    p=root('Oscilloscope',(0,0,-.062),(-8,0,-4))
    greenline=mat('Signal',(.00,.91,.48),.25,0,0,1.34)
    box(p,(0,0,.0),(2.953,1.562,1.969),ivory,.222)
    for k in [-1,1]:
        cyl(p,(k*1.464,.125,.096),.2,.169,alloy,.054,(0,90,0))
        box(p,(k*1.49,.125,.728),(.142,.228,1.423),red,.066)
        for z in range(6):
            box(p,(k*1.477,-.276,.439-z*.156),(.011,.21,.045),grey,.004)
        box(p,(k*.975,.04,-1.013),(.47,.965,.218),ink,.066)
    box(p,(0,.125,1.401),(3.122,.229,.169),red,.08)
    box(p,(-.39,-.749,.07),(2.016,.27,1.464),black,.122)
    box(p,(-.39,-.899,.07),(1.857,.073,1.293),glass,.035)
    for j in range(-3,4):
        box(p,(-.39+j*.22,-.937,.07),(.009,.005,1.16),green)
        box(p,(-.39,-.938,.07+j*.173),(1.774,.005,.009),green)
    line(p,[(-.39+k*.011,-.958,.09+.397*sin(k*.164)) for k in range(-78,79)],.031,greenline)
    for j,z in enumerate((.49,-.133,-.563)):
        cyl(p,(.997,-.89,z),.277 if not j else .17,.285,red if j==0 else alloy,.045,(90,0,0))
        cyl(p,(.997,-1.031,z),.206 if not j else .113,.043,mandarin if j==0 else pearl,.014,(90,0,0))
        box(p,(1.04,-1.055,z+.089 if not j else z+.033),(.037,.023,.124 if not j else .067),ivory,.008,(0,26,0))
    for j in range(6):
        box(p,(-1.121+.255*j,-.807,-.778),(.198,.152,.105),red if j==0 else grey,.028)

def lamp():
    camera((4.87,-10,4.9),(0,0,0),3.58)
    p=root('Phyllo',(0,0,0),(37,0,-12))
    cyl(p,(0,0,-.175),1.533,.325,ivory,.121)
    cyl(p,(0,0,-.02),1.538,.088,copper,.041)
    cyl(p,(0,0,.017),1.477,.192,ink,.088)
    ring(p,(0,0,.106),1.355,.033,mandarin)
    leds=[mat('LED',col,.21,.25,.22,1.8) for col in [(1,.124,.012),(1,.513,.041),(1,.88,.5),(.078,.823,.37),(.042,.586,.83)]]
    for j in range(144):
        a=j*pi*(3-sqrt(5));r=sqrt((j+.5)/144)*1.23
        ball(p,(r*cos(a),r*sin(a),.14),(.072,.072,.057),leds[int((a/pi+1.35)*2.5-j*.004)%5])

def parcel():
    camera((5,-9,6.27),(0,0,.147),4.13)
    p=root('Paper box',(0,0,-.134),(0,-6,0))
    paper=mat('Kraft',(.66,.361,.157),.57)
    tan=mat('Flute',(.938,.625,.324),.55)
    box(p,(0,0,-.836),(1.965,1.576,.08),tan,.025)
    for j in (-1,1):
        box(p,(j*.984,0,-.012),(.055,1.64,1.683),paper,.025)
        box(p,(0,j*.798,-.012),(1.959,.058,1.683),tan,.022)
        box(p,(0,j*1.121,1.063),(1.954,.82,.058),tan,.022,(j*36,0,0))
        box(p,(j*1.303,0,1.167),(.918,1.587,.06),paper,.022,(0,-j*47,0))
    box(p,(0,-.826,-.018),(.718,.022,1.657),red,.01)
    cross(p,0,-.855,.012,.508,ivory)
    for j in range(10):
        box(p,(1.013,-.62+j*.051,-.58),(.008,.013+j%3*.011,.236),ink)

def calc():
    camera((4,-9,6.2),(0,0,.08),3.842)
    p=root('Calculator',(0,0,0),(19,-12,3))
    box(p,(0,0,0),(2.156,3.003,.414),pearl,.206)
    box(p,(0,0,.135),(2.144,2.996,.264),ivory,.129)
    box(p,(0,.91,.257),(1.849,.726,.217),alloy,.107)
    box(p,(0,.91,.343),(1.698,.589,.098),glass,.045)
    label(p,(.09,.91,.399),'12.80',.461,lit,(0,0,0))
    for j in range(4):
        for k in range(4):
            x=(j-1.5)*.457;y=.277-k*.445
            tone=red if j==3 else (ink if k!=3 else grey)
            box(p,(x,y,.339),(.379,.372,.22),tone,.087)
            label(p,(x,y,.457),'789+456-123x.0%='[4*k+j],.246,white,(0,0,0))

def key():
    camera((3.6,-10,6.74),(0,0,0),3.633)
    p=root('Prompt key',(0,0,0),(16,-14,3))
    box(p,(0,0,-.207),(2.306,2.306,.373),black,.169)
    box(p,(0,0,-.001),(2.258,2.258,.123),brass,.061)
    for j in range(4):
        q=root('Contact',(0,0,0),(0,0,j*90),p)
        for i in range(7):
            box(q,((i-3)*.274,1.235,-.201),(.167,.489,.126),copper,.039)
    box(p,(0,0,.116),(2.111,2.111,.425),red,.212)
    box(p,(0,0,.211),(1.981,1.981,.441),amber,.217)
    label(p,(0,0,.449),'AI',1.366,white,(0,0,0),.023,.012)
    cyl(p,(-.748,-.742,.439),.068,.02,lit)

studio()
if target.startswith('buddy'): buddy()
else:
    {'solar':solar,'board':board,'scope':scope,'lamp':lamp,'parcel':parcel,'calc':calc,'core':key}[target]()
s.render.filepath=str(out/(target+'.png'))
bpy.ops.render.render(write_still=True)
