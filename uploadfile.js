var express = require ('express');
var server = express ();
server.use (express.json ());

var {MongoClient} = require('mongodb');
var mongoserver = new MongoClient('mongodb+srv://saifunnabi2525_db_user:tnzEh4G9zkGtkb5s@saifcluster.k2zoqxg.mongodb.net/');
mongoserver.connect();


var multer = require('multer')

//Configuration
var storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, './uploads');
     },
    filename: function (req, file, cb) {
        cb(null , file.originalname);
    }
});
var upload = multer({ storage: storage })

server.post('/uploadfile',upload.single('file'),async(req,res) =>{
    var myfile = req.file;
    if(myfile != null)
        {
        var query = await mongoserver.db('db2408a').collection('gallery').insertOne({"imagepath":myfile.path})
        if(query)
        {
        res.json({"File Path":myfile.path,"File Name":myfile.filename})
        }
        else
        {
            res.json({"Error":"Could not insert file to database"})
        }
    }
    else
    {
        res.json({"Error":"No File Uploaded"})
    }
})




server.listen (5000, () => {
  console.log ('server is running 5000');
});
