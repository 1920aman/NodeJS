const http=require('http');

const server=http.createServer((req, res) => {
console.log(req.url, req.method, req.headers);
if (req.url === '/home') {
  res.write('<h1>Home</h1>');
  return res.end();
}
if (req.url === '/about') {
  res.write('<h1>About</h1>');
  return res.end();
}
if (req.url === '/contact') {
  res.write('<h1>Contact</h1>');
  return res.end();
}
if (req.url === '/services') {
  res.write('<h1>Services</h1>');
  return res.end();
}
res.write('<html>');
res.write('<body>');
res.write('<head>');
res.write('  <nav>');
res.write('    <ul>');
res.write('      <li><a href="/home">Home</a></li>');
res.write('      <li><a href="/about">About</a></li>');
res.write('      <li><a href="/contact">Contact</a></li>');
res.write('      <li><a href="/services">Services</a></li>');
res.write('    </ul>');
res.write('  </nav>');  
res.write('</head>');
res.write('</body>');
res.write('</html>');
return res.end();
});
const PORT = 3001;
server.listen(PORT,()=>{
  console.log(`Server is running on port http://localhost:${PORT}`);
});