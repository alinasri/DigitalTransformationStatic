// Digital Transformation Roadmap — Static Site Server
// Run: node start.js  →  open http://localhost:8080
const http = require('http');
const fs   = require('fs');
const path = require('path');
const PORT = process.env.PORT || 8080;
const ROOT = __dirname;
const MIME = {
  '.html':'text/html; charset=utf-8', '.js':'application/javascript',
  '.css':'text/css', '.svg':'image/svg+xml', '.png':'image/png',
  '.ico':'image/x-icon', '.woff':'font/woff', '.woff2':'font/woff2',
};
http.createServer(function(req, res) {
  var p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.join(ROOT, 'index.html');
  try {
    var buf = fs.readFileSync(p);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' });
    res.end(buf);
  } catch(e) { res.writeHead(500); res.end(e.message); }
}).listen(PORT, function() {
  console.log('Open http://localhost:' + PORT);
});
