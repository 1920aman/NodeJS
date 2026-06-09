
const{ sumRequestHandler}= require('./sum');
const requestHandler=(req, res) => {
console.log(req.url, req.method);
if (req.url === '/'){

  res.setHeader('Content-Type', 'text/html');
  res.write('<html>');
  res.write('<head><title>Calculator</title></head>');
  res.write('<body><h2>welcom in my sasta calculator....</h2>');
  res.write('<a href="/calculator">Calculate</a>');
  res.write('</body>');
  res.write('</html>');
  return  res.end();
 
}
else if (req.url.toLowerCase() === '/calculator' ){
  res.setHeader('Content-Type', 'text/html');
  res.write('<html>');
  res.write('<head><title>Calculator</title></head>');
  res.write('<body><h2>Calculator....</h2>');
  res.write('<form action="/calculate-result" method="POST">');
  res.write('<input type="text" name="num1" placeholder="Enter first number" required>');
  res.write('<input type="text" name="num2" placeholder="Enter second number" required>');
  res.write('<button type="submit">SUM</button>');
  res.write('</form>');
  res.write('</body>');
  res.write('</html>');
  return  res.end();
}
else if (req.url.toLowerCase() === '/calculate-result' && req.method === 'POST'){
return sumRequestHandler(req, res);
}
 res.setHeader('Content-Type', 'text/html');
  res.write('<html>');
  res.write('<head><title>Calculator</title></head>');
  res.write('<body><h2>404 page not found</h2>');
  res.write('<a href="/">Go back to home page</a>');
  res.write('</body>');
  res.write('</html>');
  return  res.end();
 
};
exports.requestHandler = requestHandler;