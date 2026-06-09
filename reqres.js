const http = require('http');

/// This code creates a simple HTTP server using Node.js. When a request is received, it logs the request details (URL, method, and headers) to the console and responds with a basic HTML page. The server listens on port 3001.
const server=http.createServer((req, res) => {
  
  console.log(req.url, req.method, req.headers);
 if (req.url === '/'){

  res.setHeader('Content-Type', 'text/html');
  res.write('<html>');
  res.write('<head><title>My First  home Page</title></head>');
  res.write('<body><h1>Hello from my Node.js Server! Home</h1></body>');
  res.write('</html>');
  return  res.end();
 }else if (req.url === '/about'){

  res.setHeader('Content-Type', 'text/html');
  res.write('<html>');
  res.write('<head><title>My First about Page</title></head>');
  res.write('<body><h1>About Us</h1></body>');
  res.write('</html>');
  return  res.end();
 }

  res.setHeader('Content-Type', 'text/html');
  res.write('<html>');
  res.write('<head><title>My First Page</title></head>');
  res.write('<body><h1>Hello from my Node.js Server!</h1></body>');
  res.write('</html>');
  res.end();
});
const PORT = 3001;
server.listen(PORT,()=>{
  console.log(`Server is running on port http://localhost:${PORT}`);
});