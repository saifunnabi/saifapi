var express = require ('express');
var server = express ();
server.use (express.json ());

var {MongoClient} = require('mongodb');
var mongoserver = new MongoClient('mongodb://localhost:27017/saifdb');
mongoserver.connect();
var jwt = require('jsonwebtoken');
var secretkey = "abc123"
server.post('/login', async (req, res) => {
        var data = req.body;
  if (data.email == "saif@gmail.com" && data.password == "abc123") {
    
        var token = jwt.sign({email: data.email}, secretkey, {expiresIn: '1h'})
        res.json({"message": "Login Successfull", "token": token    })
    }
    
    else {
    res.json({"message": "invalid Credentials"})

}

})
server.listen(5000, () => {
    console.log('server is running 5000');
})
