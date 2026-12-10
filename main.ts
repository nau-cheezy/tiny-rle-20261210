f=require('fs'),i='/input/',n=f.readdirSync(i)[0],s=f.readFileSync(i+n,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,(r,c)=>r.length+c),f.writeFileSync('/output/'+n.slice(0,-2)+'out',s)
