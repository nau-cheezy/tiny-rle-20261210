f=require('fs'),i='/input/',n=f.readdirSync(i)[0],s=f.readFileSync(i+n,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,(r,x)=>r.length+x),f.writeFileSync('/output/'+n.slice(0,-2)+'out',s)
