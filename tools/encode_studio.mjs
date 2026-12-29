// Optional asset build. The app itself depends only on Vite and Three.js.
// Install sharp alongside the Blender output and run this script with that
// directory as the sole argument. All source image files stay outside Git.
import {createRequire} from 'node:module'
import {resolve,join} from 'node:path'
import {mkdir,writeFile,readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'

if(!process.argv[2])throw new Error('Expected the studio_art.py render directory')
const input=resolve(process.argv[2])
const sharp=createRequire(join(input,'package.json'))('sharp')
const root=fileURLToPath(new URL('../',import.meta.url))
const dest=join(root,'public','studio'),previews=join(root,'previews')
for(const folder of [dest,previews])await mkdir(folder,{recursive:true})
const poses=[]
const names=['buddy','buddy-1','buddy-2','buddy-3','buddy-4','buddy-5','buddy-6','core','solar','board','scope','lamp','parcel','calc']
for(const key of names){
  const bot=key.startsWith('buddy')
  if(bot){
    const {origin,x,z,led}=JSON.parse(await readFile(join(input,key+'.json'),'utf8'))
    const mat=[(x[0]-origin[0])/150,(x[1]-origin[1])/150,(origin[0]-z[0])/150,(origin[1]-z[1])/150,...origin].map(v=>+v.toFixed(5))
    poses.push({mat,led})
  }
  const im=sharp(join(input,key+'.png'))
  const size=key==='buddy'?1220:bot?900:key==='core'?420:384
  if(key==='buddy'||key==='core'){
    await im.clone().resize(bot?378:120).webp({quality:74,alphaQuality:80}).toFile(join(previews,key+'.webp'))
  }else if(!bot){
    await im.clone().resize(78).webp({quality:68,alphaQuality:74}).toFile(join(previews,'studio-'+key+'.webp'))
  }
  const meta=await im.resize(size).webp({quality:bot&&key!=='buddy'?85:91,alphaQuality:90,effort:5}).toFile(join(dest,key+'.webp'))
  console.log(key,size,meta.size)
}
await writeFile(join(root,'studio-poses.json'),JSON.stringify(poses)+'\n')
