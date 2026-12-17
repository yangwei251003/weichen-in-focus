import * as T from 'three'

// One airframe, two cameras. The second renderer only draws a small square
// around the aircraft. Its off-axis frustum starts exactly at the palm camera.
export function buildAirspace(node,aircraft,portrait,camera,lights,low,repaint){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
  const canvas=renderer.domElement
  canvas.setAttribute('aria-hidden','true')
  node.append(canvas)
  const scene=new T.Scene(),view=new T.PerspectiveCamera(90,1,.1,80)
  lights(scene,true)
  const capsule=new T.Group(),lift=new T.Group()
  scene.add(capsule)
  capsule.add(lift)
  lift.position.y=-.39
  const {craft,seat}=aircraft
  const eye=new T.Vector3(),heading=new T.Quaternion(),start=new T.Quaternion()
  const posture=new T.Euler(0,0,0,'ZXY')
  const local=new T.Vector3(0,.39,0)
  const from=T.MathUtils.lerp
  let side=0
  function fit(){
    const next=Math.max(236,Math.min(540,Math.round(innerWidth*.42)))
    if(next===side)return
    side=next
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,low?1.25:2,(low?460:860)/side))
    renderer.setSize(side,side)
  }
  function palm(){
    const box=portrait.getBoundingClientRect()
    camera.updateMatrixWorld()
    seat.updateWorldMatrix(true,false)
    eye.copy(local).applyMatrix4(seat.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
    camera.getWorldQuaternion(start).invert().multiply(seat.getWorldQuaternion(heading))
    const focal=box.height*camera.projectionMatrix.elements[5]/2
    return {x:box.left+box.width/2-eye.x*focal/eye.z,
      y:box.top+box.height/2+eye.y*focal/eye.z,focal}
  }
  function draw(pose,f,point){
    fit()
    if(craft.parent!==lift){lift.add(craft);repaint()}
    const {mix,yaw,pitch,roll,span}=pose
    const depth=from(-eye.z,6.8,mix)
    const length=from(point.focal,6.8*span/2.14,mix)
    const dx=eye.x*(1-mix),dy=eye.y*(1-mix)
    capsule.position.set(dx,dy,-depth)
    heading.setFromEuler(posture.set(pitch,yaw,roll,'ZXY'))
    capsule.quaternion.copy(start).slerp(heading,mix)
    view.setViewOffset(length*2,length*2,length+dx*length/depth-side/2,
      length-dy*length/depth-side/2,side,side)
    aircraft.spin(f,pose.roll*mix)
    renderer.render(scene,view)
  }
  function dock(){
    if(craft.parent!==seat){seat.add(craft);repaint()}
  }
  function dispose(){
    dock()
    renderer.dispose()
    canvas.remove()
  }
  return {draw,palm,dock,dispose}
}
