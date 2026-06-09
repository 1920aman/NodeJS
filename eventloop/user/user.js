const http = require('http');
const fs = require('fs');

/// user input
const requestHandler=(req, res) => {
  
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
req.method == 'POST')
 {
  /// 
  const body=[];
  req.on('data',chunk=>{
    console.log(chunk);
    body.push(chunk);
  });
  req.on('end',()=>{
    const fullbBody=Buffer.concat(body).toString();
    console.log(fullbBody);
    const params=new URLSearchParams(fullbBody);

    const bodyObject=Object.fromEntries(params);
    console.log(bodyObject);
    fs.writeFile('user.txt',JSON.stringify(bodyObject),error=>{
      console.log("data return successfully....");
      
      res.statusCode = 302;
    
      res.setHeader('Location', '/');
      return res.end();
    });
  });

 }
else{
res.setHeader('Content-Type', 'text/html');
res.write('<html>');
res.write('<head><title>My First Page</title></head>');
res.write('<body><h1>Hello from my Node.js Server!</h1></body>');
res.write('</html>');
res.end();

}
};
module.exports=requestHandler;
