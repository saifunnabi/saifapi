var http = require ('http');
var server = http.createServer ((req, res) => {
  if (req.url == '/hhh')
     { 
    res.write ('api is working ');
    res.end ();
  }
    else
         {
    res.write ('wrong url');
    res.end ();
}
})
server.listen (5000, () => {
  console.log ('server is running 5000');
});
