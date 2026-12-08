const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')
const morgan = require('morgan')
const app = express()

const Fruit = require('./models/fruit.js')

//mongoose/MongoDB connection
mongoose.connect(process.env.MONGODB_URI).catch((error) => {
    console.log('MongoDB connection error:', error.message)
})

mongoose.connection.on('connected', () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

app.use(morgan('dev'))

app.use(express.urlencoded({ extended: false}))
app.use(express.static('public'))


app.get('/',(req,res) => {
    // res.send('our fruits app is running 🍓')
    res.render('home.ejs')
})

app.get('/fruits/new',(req,res) => {
    res.render('fruits/new.ejs')
})

app.post('/fruits', async (req,res) => {

    if (req.body.isReadyToEat === 'on') {
        req.body.isReadyToEat = true;
    }   else {
        req.body.isReadyToEat = false;
    }

    const createdFruits = await Fruit.create(req.body)
    console.log(createdFruits)
    res.redirect('/fruits')

})


app.get('/fruits', async (req,res) => {

    const allFruits = await Fruit.find({})
    res.render('fruits/index.ejs',{
        fruits: allFruits
    })
})

app.get('/fruits/:fruitId', async(req,res) => {
    const foundFruit = await Fruit.findById(req.params.fruitId)
    res.render('fruits/show.ejs', {
        foundFruit: foundFruit
    })
})

app.listen(3000, () => {
    console.log('listening on port 3000')
})