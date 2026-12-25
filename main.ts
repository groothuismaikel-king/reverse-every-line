import{readdirSync as r,readFileSync as d,writeFileSync as w}from'fs'
let f=r('/input')[0],a=d('/input/'+f,'utf8').split('\n')
a.at(-1)||a.pop()
w('/output/'+f.slice(0,-2)+'out',a.map(l=>[...l].reverse().join('')+'\n').join(''))
