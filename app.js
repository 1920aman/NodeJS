const http = require('http');


const server=http.createServer((req, res) => {
  
  console.log(req);
  process.exit();
});
const PORT = 3001;
server.listen(PORT,()=>{
  console.log(`Server is running on port http://localhost:${PORT}`);
});