
const fs = require('fs');

/// user input
const userRequestHandler=  (req, res) => {
  
  console.log(req.url, req.method);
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
  ////////  reading the data from the form
  const body = [];
req.on('data', (chunk) => {
  console.log(chunk);
  body.push(chunk);
  });
  /// when the data is fully received
req.on('end', () => {
  const fullbody = Buffer.concat(body).toString();
  console.log(fullbody);
  const params = new URLSearchParams(fullbody);
  // const bodyObject = {};
  // for (const [key, val] of params.entries()) {
  //   bodyObject[key] = val;
  // }
  const bodyObject = Object.fromEntries(params);
  console.log(bodyObject);
  fs.writeFileSync('userdetails.txt', JSON.stringify(bodyObject));
});
/////////////////////////////////
res.statusCode = 302;
res.setHeader('Location', '/');``
 }

res.setHeader('Content-Type', 'text/html');
res.write('<html>');
res.write('<head><title>My First Page</title></head>');
res.write('<body><h1>Hello from my Node.js Server!</h1></body>');
res.write('</html>');
res.end();


};
module.exports = userRequestHandler;