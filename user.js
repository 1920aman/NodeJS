const http = require('http');
const fs = require('fs');

/// user input
const server=http.createServer((req, res) => {
  
  console.log(req.url, req.method, req.headers);
 if (req.url === '/'){

  res.setHeader('Content-Type', 'text/html');
  res.write('<html>');
  res.write('<head><title>My First  home Page</title></head>');
  res.write('<body><h2>Enter your details</h2>');
  res.write('<form action="/submit-details" method="POST">');
  res.write('<label for="name">Name:</label>');
  res.write('<input type="text" id="name" name="name"><br><br>');
  res.write('<label for="gender">Gender</label> <br>');
  res.write('<input type="radio" id="male" name="gender" value="Male"><label for="male">Male</label><br>');
  res.write('<input type="radio" id="female" name="gender" value="Female"><label for="female">Female</label><br><br>');
  res.write('<input type="submit" value="Submit">');
  res.write('</form>');
  res.write('</body>');
  res.write('</html>');
  return  res.end();
 }
 else if (req.url.toLowerCase() === '/submit-details' && 
req.method == 'POST') {
fs.writeFileSync('user.txt','aman banik');
res.statusCode = 302;
res.setHeader('Location', '/');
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