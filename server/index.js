const http = require('node:http')
const fs = require('node:fs')
http.createServer((req,res)=>{
  res.writeHead(200, {'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'})
  fs.createReadStream(__dirname+'/../index.html').pipe(res)
}).listen(process.env.PORT || 4000)
