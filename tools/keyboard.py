import bpy, sys, os, math
from math import sin,cos,pi,radians
from mathutils import Vector,Matrix
from pathlib import Path
D=Path(__file__).parent
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='CYCLES'
s.cycles.samples=5
s.cycles.use_denoising=True
s.cycles.max_bounces=4
s.render.threads_mode='FIXED'
s.render.threads=9
s.render.film_transparent=True
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.world=bpy.data.worlds.new('Studio')
s.world.use_nodes=True
s.world.node_tree.nodes['Background'].inputs[0].default_value=(.83,.85,.9,1)
s.world.node_tree.nodes['Background'].inputs[1].default_value=.48
def mat(name,color,rough=.44,metal=.0):
 m=bpy.data.materials.new(name);m.use_nodes=True
 node=m.node_tree.nodes.get('Principled BSDF')
 node.inputs['Base Color'].default_value=(*color,1)
 node.inputs['Roughness'].default_value=rough
 node.inputs['Metallic'].default_value=metal
 return m
cream=mat('Bone',(.91,.88,.81))
grey=mat('Warm gray',(.49,.475,.438))
case=mat('Pearl',(.72,.688,.62),.27,.27)
gold=mat('Metal',(.50,.46,.41),.24,.9)
black=mat('Graphite',(.028,.030,.034),.37)
dark=mat('Black ink',(.006,.008,.01),.46)
orange=mat('Tangerine',(1,.058,.002),.36)
white=mat('Legend',(.99,.99,.96))
bpy.ops.object.empty_add()
root=bpy.context.object
def done(o,m):
 o.data.materials.append(m);o.parent=root
 return o
def bevel(o,b):
 if b>0:
  a=o.modifiers.new('soft','BEVEL');a.width=b;a.segments=5;a.use_clamp_overlap=True
  o.modifiers.new('planes','WEIGHTED_NORMAL')
def box(x,y,z,w,d,h,b,m):
 bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
 o=bpy.context.object
 for v in o.data.vertices: v.co.x*=w;v.co.y*=d;v.co.z*=h
 bevel(o,b);return done(o,m)
def cyl(x,y,z,r,h,b,m,n=80):
 bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=h,location=(x,y,z))
 o=bpy.context.object;bevel(o,b);return done(o,m)
font=bpy.data.fonts.load('C:/Windows/Fonts/arialbd.ttf')
symbols=bpy.data.fonts.load('C:/Windows/Fonts/seguisym.ttf')
def label(x,y,z,txt,size,m,rot=0,sym=False,front=False):
 c=bpy.data.curves.new('legend','FONT');c.body=txt;c.size=size;c.font=symbols if sym else font;c.align_x='CENTER';c.align_y='CENTER'
 o=bpy.data.objects.new(txt,c);s.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(pi/2 if front else 0,0,rot)
 done(o,m);return o
def star(x,y,z,size,m):
 for j in range(4):
  o=box(x,y,z+j*.0006,size,size*.145,.006,.002,m);o.rotation_euler.z=j*pi/4
def cap(x,y,z,w,h,material,txt,large=False):
 # custom injection-moulded shape, rolled lip and a concave crown
 verts=[];faces=[];N=40
 profiles=[(.00,.05,.095),(.017,.016,.10),(.04,.01,.11),(.09,.015,.115),(h-.094,.157,.122),(h-.046,.18,.122),(h-.018,.209,.124),(h-.002,.253,.126),(h,.28,.124),(h-.01,.35,.115),(h-.016,.44,.108)]
 for height,p,r in profiles:
  for j in range(4):
   a=j*pi/2
   for k in range(10):
    ang=a+k/9*pi/2
    verts.append((x+math.copysign((w-p)/2-r,cos(a+.4))+r*cos(ang),y+math.copysign((.963-p)/2-r,sin(a+.4))+r*sin(ang),z+height))
 for i in range(len(profiles)-1):
  for j in range(N):
   q=i*N+j;r=i*N+(j+1)%N
   faces.append((q,r,r+N,q+N))
 faces += [tuple(range(len(verts)-N,len(verts))),tuple(reversed(range(N)))]
 mesh=bpy.data.meshes.new('PBT');mesh.from_pydata(verts,[],faces);mesh.update()
 for f in mesh.polygons: f.use_smooth=True
 o=bpy.data.objects.new('Key '+txt,mesh);s.collection.objects.link(o);done(o,material)
 ink=white if material in (orange,black) else dark
 if txt=='*':star(x,y,z+h-.009,.48 if large else .36,ink)
 elif txt=='return':
  label(x-.24,y,z+h-.012,'Enter',.244,ink)
  label(x+.48,y,z+h-.012,'↵',.48,ink,sym=True)
 elif txt=='space':
  label(x,y,z+h-.012,'K  E  Y  F  O  R  M     /     K  7  5',.122,ink)
 elif txt in ['←','↓','↑','→','⌘','↵','⇧']:
  label(x,y,z+h-.012,txt,1.02 if large else .57,ink,sym=True)
 elif txt:
  size=.344 if len(txt)==1 else .202 if len(txt)>=4 else .238
  if large: size=.37
  label(x,y,z+h-.012,txt,size,ink)
def board():
 box(0,0,-.20,16.75,6.98,.65,.25,case)
 box(0,0,-.392,16.57,6.88,.32,.15,black)
 box(0,0,-.311,16.72,6.96,.035,.016,gold)
 box(0,0,.055,16.76,6.985,.35,.162,case)
 box(0,0,.213,16.12,6.40,.085,.041,black)
 box(0,0,.255,15.98,6.27,.045,.021,dark)
 box(6.55,-3.489,-.018,1.45,.02,.124,.009,dark)
 box(6.70,-3.503,-.018,1.1,.02,.086,.008,orange)
 label(-6.38,-3.497,-.04,'K E Y F O R M    /    K 7 5',.164,black,front=True)
 for i in range(3):
  box(-7.83+i*.12,-3.50,-.032,.066,.022,.155,.01,orange)
 rows=[
  [('Esc',1,orange),.44,*[('F'+str(j),1,black if 5<=j<=8 else grey) for j in range(1,5)],.26,*[('F'+str(j),1,black) for j in range(5,9)],.26,*[('F'+str(j),1,grey) for j in range(9,13)],.06,('Del',1,black)],
  ['\u0060',*'1234567890-=',('Back',2,grey),('Home',1,black)],
  [('Tab',1.5,grey),*'QWERTYUIOP[]',('\\',1.5,grey),('PgUp',1,black)],
  [('Caps',1.75,grey),*"ASDFGHJKL;'",('return',2.25,orange),('PgDn',1,black)],
  [('Shift',2.25,black),*'ZXCVBNM,./',('Shift',1.75,grey),('↑',1,orange),('End',1,black)],
  [('Ctrl',1.25,black),('Opt',1.25,grey),('Alt',1.25,grey),('space',6.25,cream),('Alt',1,grey),('Fn',1,grey),('*',1,black),('←',1,black),('↓',1,black),('→',1,black)]]
 for j,row in enumerate(rows):
  x=-8
  for item in row:
   if type(item) is float:x+=item;continue
   t,w,m=item if type(item) is tuple else (item,1,cream)
   cap(x+w/2,2.615-j-(.23 if j else 0),.293,w-.042,.56-.019*j,m,t)
   x+=w
 x=7.474;y=2.614
 cyl(x,y,.45,.489,.39,.03,dark)
 cyl(x,y,.77,.444,.486,.033,gold)
 for j in range(52):
  a=j/52*2*pi;cyl(x+.434*cos(a),y+.434*sin(a),.79,.018,.38,.007,gold,10)
 cyl(x,y,1.006,.394,.035,.014,black)
 cyl(x,y,1.024,.334,.013,.006,black)
 box(x,y+.276,1.032,.044,.218,.01,.004,orange)
 for x in (-8.189,8.189):
  for y in (-2.971,2.971):
   cyl(x,y,.228,.063,.012,.005,gold)
   box(x,y,.235,.068,.018,.004,.0,dark).rotation_euler.z=.63
def light(pos,power,size,color):
 bpy.ops.object.light_add(type='AREA',location=pos);a=bpy.context.object
 a.data.energy=power;a.data.shape='DISK';a.data.size=size;a.data.color=color
 a.rotation_euler=(-a.location).to_track_quat('-Z','Y').to_euler()
light((-6,6,11),1800,8,(1,.935,.856))
light((8,0,6),510,8,(.89,.925,1))
light((2,4,-3),800,6,(1,.94,.86))
bpy.ops.object.camera_add(location=(0,0,36));cam=bpy.context.object
s.camera=cam;cam.data.type='ORTHO'
arg=sys.argv[-1]
if arg in ('draft','board','flat'):
 board()
 root.rotation_mode='QUATERNION'
 root.rotation_quaternion=(Matrix.Rotation(radians(9),4,'Z')@Matrix.Rotation(radians(-40),4,'X')@Matrix.Rotation(radians(16),4,'Z')).to_quaternion()
 cam.data.ortho_scale=19.4
 s.render.resolution_x=1050 if arg=='draft' else 2290
 s.render.resolution_y=700 if arg=='draft' else 1526
 if arg=='flat':
  root.rotation_quaternion=Matrix.Rotation(radians(-4),4,'X').to_quaternion()
  s.render.resolution_x=1700;s.render.resolution_y=930
 if arg!='draft':s.cycles.samples=22; s.cycles.use_denoising=False
else:
 mat_,txt,angles={'spark':(orange,'*',(-37,24,-17)),'command':(cream,'⌘',(-24,-23,22)),'shift':(black,'⇧',(-31,21,19)),'esc':(orange,'Esc',(-36,-14,16))}[arg]
 cap(0,0,-.3,.966,.62,mat_,txt,True)
 root.rotation_euler=tuple(map(radians,angles))
 cam.data.ortho_scale=1.63
 s.render.resolution_x=430;s.render.resolution_y=430
 s.cycles.samples=22
s.render.resolution_percentage=100
s.render.filepath=str(D/(arg+'.png'))
bpy.ops.render.render(write_still=True)


