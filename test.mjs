import * as THREE from './dist/three.module.min.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const elements={}
Object.assign(globalThis,{innerWidth:390,innerHeight:844,devicePixelRatio:2,document:{body:{append(){}},querySelector:s=>elements[s]??={}},localStorage:{},onkeydown:null,onpointerdown:null,onresize:null})
const T={...THREE,WebGLRenderer:class{setPixelRatio(){} setSize(){} render(){} setAnimationLoop(){}}}
new Function('T','assert',fs.readFileSync('dist/game.js','utf8').split('\n').slice(1).join('\n')+`
frame(1);flap();stop();assert.equal(state,'paused');flap()
for(let n=1;n<125;n++){
 if(bird.position.y<-.55)flap()
 frame(n*16)
}
assert.equal(points,1)
for(let n=125;n<220;n++)frame(n*16)
assert.equal(state,'dead');assert.equal(record,1)
deadAt=-500;flap();assert.equal(points,0);assert.equal(state,'fly')
console.log('pass')
`)(T,assert)
