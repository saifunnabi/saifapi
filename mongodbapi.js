var express = require ('express');
var server = express ();
server.use (express.json ());

var {MongoClient} = require('mongodb');
var mongoserver = new MongoClient('process.env.MONGODB_URI');
mongoserver.connect();

server.listen(5000, () => {
    console.log('server is running 5000');
});

//Get api
server.get('/hhh', async (req, res) => {
   var query = await mongoserver.db('saifAltas').collection('users').find().toArray();
    res.json({message: 'api is working', data: query});
});



server.listen (5000, () => {
  console.log ('server is running 5000');
});
