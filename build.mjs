import {cpSync,copyFileSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
const version='1.0.'+(process.env.GITHUB_RUN_NUMBER||'0')+'+'+(process.env.GITHUB_SHA?.slice(0,7)||Date.now())
rmSync('dist',{recursive:true,force:true})
cpSync('src','dist',{recursive:true})
for(const part of ['core','module']) {
  const file='three.'+part+'.min.js'
  copyFileSync('node_modules/three/build/'+file,'dist/'+file)
}
copyFileSync('node_modules/three/LICENSE','dist/three-LICENSE.txt')
for(const f of ['dist/index.html','dist/sw.js']) writeFileSync(f,readFileSync(f,'utf8').replaceAll('VERSION',version))
console.log(version)
