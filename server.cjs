const express = require('express');
const app = express();
const port = 9000;
const mongoose = require('mongoose');
const cors = require('cors');

app.use(express.json());
app.use(cors());
const fs = require('fs');
const multer = require('multer')

let mystorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads");
  },
  filename: (req, file, cb) => {
    var picname = Date.now() + file.originalname;
    cb(null, picname);
  }
});
let upload = multer({ storage: mystorage });


mongoose.connect('mongodb://127.0.0.1:27017/restorandb')
  .then(() => console.log('Connected to MongoDB!'))
  .catch((error) => console.error('Error connecting to MongoDB:', error));

//signup
var signupSchema = mongoose.Schema({
  name: String,
  userName: { type: String, unique: true },
  password: String,
  usertype: String
}, { versionKey: false });

var SignupModel = mongoose.model('signup', signupSchema, 'signup');


app.post('/api/signup', async (req, res) => {
  try {
    var newrecord = new SignupModel({
      name: req.body.name,
      userName: req.body.userName,
      password: req.body.password,
      usertype: 'normal'
    });
    var result = await newrecord.save();

    var signupinfo = await SignupModel.find({
      userName: req.body.userName,
      password: req.body.password
    }).select('-password');
    if (result) {
      res.status(201).send({ statuscode: 1, msg: 'Signup Successful', pdata: signupinfo[0] });
    }
  } catch (e) {
    if (e.code === 11000) {
      res.status(400).send({ statuscode: 0, msg: 'Username already exists ' });
    } else {
      console.error(e);
      res.status(500).send({ statuscode: -1, msg: 'Some Error Occurred' });
    }
  }
});

//listofusers
app.get("/api/getallusers", async (req, res) => {
  var result = await SignupModel.find();
  if (result.length === 0) {
    res.status(200).send({ statuscode: 0 })
  }
  else {
    res.status(200).send({ statuscode: 1, membersdata: result })
  }
})

app.delete("/api/deluser/:uid", async (req, res) => {
  var result = await SignupModel.deleteOne({ _id: req.params.uid })
  if (result.deletedCount === 1) {
    res.status(200).send({ statuscode: 1 })
  }
  else {
    res.status(200).send({ statuscode: 0 })
  }
})

//search user
app.get("/api/searchuser", async (req, res) => {
  var result = await SignupModel.find({ userName: req.query.un })
  if (result.length === 0) {
    res.status(200).send({ statuscode: 0 })
  }
  else {
    res.status(200).send({ statuscode: 1, searchdata: result })
  }
})

//login
app.post('/api/login', async (req, res) => {

  var result = await SignupModel.find({
    userName: req.body.userName,
    password: req.body.password
  }).select('-password');

  try {
    if (result.length === 0) {
      res.status(200).send({ statuscode: 0, msg: 'Incorrect username or password.' });
    } else {
      res.status(200).send({ statuscode: 1, pdata: result[0] });
    }
  } catch (error) {
    console.error(error);
    res.status(500).send({ statuscode: -1, msg: 'Some Error Occurred' });
  }
});


//changepassword
app.put("/api/changepassword", async (req, res) => {
  try {
    var updateresult = await SignupModel.updateOne({ userName: req.body.userName, password: req.body.currentpass }, { $set: { password: req.body.newpass } });

    if (updateresult.modifiedCount === 1) {
      res.status(200).send({ statuscode: 1 })
    }
    else {
      res.status(200).send({ statuscode: 0 })
    }
  }
  catch (e) {
    console.log(e);
    res.status(500).send({ statuscode: -1, msg: "Some error occured" })
  }
})


//managemenu
var catSchema = mongoose.Schema({ catname: String, catpic: String, rate: String, dis: String, stock: String, descp: String }, { versionKey: false })

var CatModel = mongoose.model("menu", catSchema, "menu");
app.post("/api/savecategory", upload.single('catpic'), async (req, res) => {
  try {
    var picturename;
    if (!req.file) {
      picturename = "noimage.jpg";
    }
    else {
      picturename = req.file.filename;
    }
    var newrecord = new CatModel({ catname: req.body.catname, catpic: picturename, rate: req.body.rate, dis: req.body.dis, descp: req.body.descp })
    var result = await newrecord.save();
    if (result) {
      res.status(200).send({ statuscode: 1 })
    }
    else {
      res.status(200).send({ statuscode: 0 })
    }
  }
  catch (e) {
    console.log(e);
    res.status(500).send({ statuscode: -1, msg: "Some error occured" })
  }
})


app.get("/api/getallcat", async (req, res) => {
  var result = await CatModel.find();
  if (result.length === 0) {
    res.status(200).send({ statuscode: 0 })
  }
  else {
    res.status(200).send({ statuscode: 1, catdata: result })
  }
})


app.put("/api/updatecategory", upload.single('catpic'), async (req, res) => {
  try {
    var picturename;
    if (!req.file) {
      picturename = req.body.oldpicname;
    }
    else {
      picturename = req.file.filename;

      if (req.body.oldpicname !== "noimage.jpg") {
        fs.unlinkSync(`public/uploads/${req.body.oldpicname}`);
      }
    }

    var updateresult = await CatModel.updateOne({ _id: req.body.cid }, { $set: { catname: req.body.catname, catpic: picturename, rate: req.body.rate, dis: req.body.dis, descp: req.body.descp } });

    if (updateresult.modifiedCount === 1) {
      res.status(200).send({ statuscode: 1 })
    }
    else {
      res.status(500).send({ statuscode: 0 })
    }
  }
  catch (e) {
    console.log(e);
    res.status(500).send({ statuscode: -1, msg: "Some error occured" })
  }
})


app.delete("/api/deldish/:uid", async (req, res) => {
  var result = await CatModel.deleteOne({ _id: req.params.uid })
  if (result.deletedCount === 1) {
    res.status(200).send({ statuscode: 1 })
  }
  else {
    res.status(200).send({ statuscode: 0 })
  }
})

app.get("/api/fetchnewprods", async (req, res) => {
  var result = await CatModel.find().sort({ "addedon": -1 }).limit(6)
  if (result.length === 0) {
    res.status(200).send({ statuscode: 0 })
  }
  else {
    res.status(200).send({ statuscode: 1, proddata: result })
  }
})

//add to cart
var cartSchema = mongoose.Schema({ pid: String, picture: String, ProdName: String, Rate: Number, Qty: Number, TotalCost: Number, Username: String }, { versionKey: false })

var CartModel = mongoose.model("cart", cartSchema, "cart");

app.post("/api/savetocart", async (req, res) => {

  var newrecord = new CartModel({ pid: req.body.pid, picture: req.body.picture, ProdName: req.body.pname, Rate: req.body.rate, Qty: req.body.qty, TotalCost: req.body.tc, Username: req.body.username })

  var result = await newrecord.save();

  if (result) {
    res.status(200).send({ statuscode: 1 })
  }
  else {
    res.status(200).send({ statuscode: 0 })
  }
})


app.get("/api/getcart", async (req, res) => {
  try {
    var result = await CartModel.find({ Username: req.query.un })
    if (result.length === 0) {
      res.status(200).send({ statuscode: 0 })
    }
    else {
      res.status(200).send({ statuscode: 1, cartinfo: result })
    }
  }
  catch (e) {
    res.status(500).send({ statuscode: -1, errmsg: e.message })
  }
})

app.delete("/api/delcartitem/:uid", async (req, res) => {
  var result = await CartModel.deleteOne({ _id: req.params.uid })
  if (result.deletedCount === 1) {
    res.status(200).send({ statuscode: 1 })
  }
  else {
    res.status(200).send({ statuscode: 0 })
  }
})


//contact
var contactSchema = mongoose.Schema({
  name: String,
  mail: String,
  subject: String,
  message: String
}, { versionKey: false });

var ContactModel = mongoose.model('UserMsg', contactSchema, 'UserMsg');


app.post('/api/usermsg', async (req, res) => {
  try {
    var newrecord = new ContactModel({ name: req.body.name, mail: req.body.email, subject: req.body.subj, message: req.body.msg })
    var result = await newrecord.save();
    if (result) {
      res.status(200).send({ statuscode: 1 })
    }
    else {
      res.status(200).send({ statuscode: 0 })
    }
  }
  catch (e) {
    console.log(e);
    res.status(500).send({ statuscode: -1, msg: "Some error occured" })
  }
});

app.get("/api/fetchallmsg", async (req, res) => {
  var result = await ContactModel.find();
  if (result.length === 0) {
    res.status(200).send({ statuscode: 0 })
  }
  else {
    res.status(200).send({ statuscode: 1, infodata: result })
  }
})

//order

var orderSchema = mongoose.Schema({ username: String, saddress: String, city: String, state: String, phone: Number, billamt: Number, OrderDate: String, PayMode: String, OrderProducts: [Object], status: String }, { versionKey: false })

var OrderModel = mongoose.model("finalorder", orderSchema, "finalorder");

app.post("/api/saveorder", async (req, res) => {

  var newrecord = new OrderModel({ username: req.body.userName, saddress: req.body.saddr, city: req.body.city, state: req.body.state, phone: req.body.phone, billamt: req.body.tbill, OrderDate: new Date(), PayMode: req.body.paymethod, OrderProducts: req.body.cartinfo, status: "Payment received, processing" })

  var result = await newrecord.save();

  if (result) {
    res.status(200).send({ statuscode: 1 })
  }
  else {
    res.status(200).send({ statuscode: 0 })
  }
})

app.delete("/api/deletecart", async (req, res) => {
  var result = await CartModel.deleteMany({ Username: req.query.un })
  if (result.deletedCount >= 1) {
    res.status(200).send({ statuscode: 1 })
  }
  else {
    res.status(200).send({ statuscode: 0 })
  }
})


//ordersummary
app.get("/api/getorderid", async (req, res) => {
  try {
    var result = await OrderModel.findOne({ username: req.query.un }).sort({ "OrderDate": -1 });
    if (result) {
      res.status(200).send({ statuscode: 1, orderdata: result });
    } else {
      res.status(200).send({ statuscode: 0 });
    }
  } catch (e) {
    res.status(500).send({ statuscode: -1, errmsg: e.message });
  }
});

//vieworder
app.get("/api/getallorders", async (req, res) => {
  var result = await OrderModel.find().sort({ "OrderDate": -1 })
  if (result.length === 0) {
    res.status(200).send({ statuscode: 0 })
  }
  else {
    res.status(200).send({ statuscode: 1, ordersdata: result })
  }
})

//updatestatus

app.put("/api/updatestatus", async (req, res) => {
  try {
    var updateresult = await OrderModel.updateOne({ _id: req.body.orderid }, { $set: { status: req.body.newst } });

    if (updateresult.modifiedCount === 1) {
      res.status(200).send({ statuscode: 1 })
    }
    else {
      res.status(200).send({ statuscode: 0 })
    }
  }
  catch (e) {
    console.log(e);
    res.status(500).send({ statuscode: -1, msg: "Some error occured" })
  }
})

//orderitem
app.get("/api/getorderproducts", async (req, res) => {
  var result = await OrderModel.findOne({ _id: req.query.orderno });
  if (result.length === 0) {
    res.status(200).send({ statuscode: 0 })
  }
  else {
    res.status(200).send({ statuscode: 1, items: result.OrderProducts })
  }
})

//orderhistory
app.get("/api/getuserorders", async (req, res) => {
  var result = await OrderModel.find({ username: req.query.un }).sort({ "OrderDate": -1 })

  if (result.length === 0) {
      res.status(200).send({ statuscode: 0 })
  }
  else {
      res.status(200).send({ statuscode: 1, ordersdata: result })
  }
})


app.listen(port, () => {
  console.log('Server is running on ' + port);
});
