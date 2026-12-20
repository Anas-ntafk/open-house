
const Listing = require('../models/listing')

let home = (req, res) => {
    res.render('home.ejs')
}

const index = (req, res) => {
    res.render('listings/index.ejs')
}
const showNewForm = (req, res) => {
    res.render('listings/new.ejs')
}
const create = (req, res) => {
    console.log(req.body)
    res.send('created a listing')
}

module.exports = {
    index,
    showNewForm,
    create,
}