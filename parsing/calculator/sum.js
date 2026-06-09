const sumRequestHandler = (req, res) => {

console.log('Handling sum request...',req.url);
const body = [];
req.on('data', (chunk) => {
  body.push(chunk);
});
req.on('end', () => {
  const bodyStr= Buffer.concat(body).toString();
  const params = new URLSearchParams(bodyStr);
  const bodyObj = Object.fromEntries(params.entries());
  console.log('Parsed body object:', bodyObj);
  const result=Number(bodyObj.num1) + Number(bodyObj.num2);
  console.log('Calculated result:', result);
  res.setHeader('Content-Type', 'text/html');
res.write('<html>');
res.write('<head><title>Calculator Result</title></head>');
res.write('<body><h2>Result: </h2>');
res.write(`<p>${result}</p>`);
res.write('<a href="/calculator">Go back to calculator</a>');
res.write('</body>');
res.write('</html>');
return  res.end();

});

};
exports.sumRequestHandler = sumRequestHandler;