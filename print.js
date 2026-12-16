// A small original edition of diagrammatic covers for tools that have no public UI.
// These are illustrations. Real interface captures are kept separate.
const inks=[
 ['#203427','#85d8b1','#f4e9c5'],['#243657','#6fbfff','#eef3e8'],['#372450','#cfacf9','#fff3d6'],
 ['#ac3717','#ff9b5d','#fff1df'],['#704238','#e99f90','#f5e7cf'],['#00625e','#5ed5c1','#f9e5ae'],
 ['#312e26','#f2b53b','#f3efe5'],['#1f393b','#b9cb72','#fff9e4'],['#183e66','#86d7ec','#ffdf9b']]
const signs={
 key:'M-36-14H14V8H35V-22H48V23H14V44L-38 13L14-18V-3H-36Z',
 spark:'M0-51V51M-51 0H51M-36-36L36 36M36-36L-36 36',
 light:'M-16 25C-16 3-37 2-37-18A37 34 0 1 1 37-18C37 2 16 3 16 25ZM-12 39H12M0-5V25M-12-16L0-5L12-16',
 paper:'M-32-46H12L34-24V46H-32ZM12-46V-24H34M-16-6H12M-16 9H17M-16 24H3',
 book:'M-45-34Q-25-42 0-26Q25-42 45-34V35Q23 27 0 43Q-25 27-45 35ZM0-26V43',
 gear:'M-17-31L-13-46H13L17-31L33-22L44-20L48 4L35 14L28 29L24 43H-3L-11 32L-26 28L-43 28L-49 5L-36-6L-32-23ZM0-16A17 17 0 1 0 .1-16',
 lens:'M-42-6A35 35 0 1 0 28-6A35 35 0 1 0-42-6M17 18L45 46M-25-8A18 18 0 0 1-7-26',
 chart:'M-42-38V39H45M-29 9L-9-16L9 0L41-36M18-36H41V-13',
 chip:'M-30-30H30V30H-30ZM-11-11H11V11H-11ZM-15-44V-30M0-44V-30M15-44V-30M-15 44V30M0 44V30M15 44V30M44-15H30M44 0H30M44 15H30M-44-15H-30M-44 0H-30M-44 15H-30',
 orb:'M-41 0A41 41 0 1 0 41 0A41 41 0 1 0-41 0M0-41Q-38 0 0 41Q38 0 0-41M-40 0H40',
 pen:'M-40 43L-35 17L23-41L43-21L-15 37ZM11-29L31-9M-35 17L-15 37M9 41H45',
 cloud:'M-25 24C-53 24-55-12-30-14C-20-49 24-48 26-8C54-12 52 24 30 24ZM-18 39H22'
}
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const cache=new Map()
export function jacket(p){
 if(cache.has(p.slug))return cache.get(p.slug)
 const seed=Array.from(p.slug).reduce((h,x)=>(h*31+x.charCodeAt(0))%907,71)
 const [dark,bright,cream]=inks[seed%inks.length]
 const bg=seed%3===2?dark:cream,ink=bg===dark?cream:dark
 const angle=seed%32-16,reverse=seed%2
 const orbit=series(9,i=>'<ellipse cx="320" cy="180" rx="'+(228+i*7)+'" ry="'+(43+i*9)+'" transform="rotate('+(angle+i*3)+' 320 180)" />')
 const strips=series(24,i=>'<path d="M'+(i*4)+' 0v'+(4+(i*seed%13))+'" stroke-width="'+(i%4?1:3)+'"/>')
 const shape=seed%3
 const layers=series(6,i=>{
  const tone=i===5?cream:i===4?bright:i===3?dark:i===2?cream:bright
  return '<g transform="translate('+((i-3)*(reverse?9:-9))+' '+(41-i*13)+')"><rect x="-109" y="-99" width="218" height="198" rx="'+[99,31,58][shape]+'" fill="'+tone+'" stroke="'+dark+'" stroke-width="3"/>'+(i===5?'<path d="'+(signs[p.prop]||signs.spark)+'" stroke="'+dark+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="54" cy="-56" r="10" fill="'+bright+'" stroke="'+dark+'" stroke-width="3"/>':'')+'</g>'
 })
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><defs><pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="'+ink+'" opacity=".21"/></pattern></defs><path fill="'+bg+'" d="M0 0h640v360H0z"/><path fill="url(#grid)" d="M0 0h640v360H0z"/><g fill="none" stroke="'+ink+'" opacity=".25">'+orbit+'</g><g transform="translate(320 170) rotate('+angle+') skewX('+(reverse?-15:15)+') scale(1 .86)">'+layers+'</g><g fill="'+ink+'" font-family="monospace" font-weight="bold"><text x="28" y="45" font-size="16">WY / '+String(p.id+1).padStart(3,'0')+'</text><text x="28" y="331" font-size="17">'+p.slug.toUpperCase()+'</text></g><g stroke="'+ink+'" transform="translate(510 315)">'+strips+'</g><path d="M577 42h30m-15-15v30m-11-26 22 22m-22 0 22-22" stroke="'+ink+'" stroke-width="5"/></svg>'
 const result="data:image/svg+xml,"+encodeURIComponent(svg).replaceAll("'","%27")
 cache.set(p.slug,result)
 return result
}
