require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8','1.1.1.1']);

const express = require('express');
const mongoose = require ('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static (__dirname));

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('connected to MongoDB!'))
.catch(err => console.error('MongoDB error:',err));

const Contact = mongoose.model('contact',{
    name: String,
    email: String,
    message : String,
    date: {type:Date, default: Date.now }
});

app.post('/api/contact',async (req, res) => {
    try{
    await new Contact(req.body).save();
    res.json({message: 'Message saved to MongoDB!'});
    } catch (err) {
res.status(500).json({error: 'Failed to save message'});
}
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>console.log(`Server running on port  $ {PORT}`) );
