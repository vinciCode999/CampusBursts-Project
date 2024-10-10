const express = require('express')
const app = express()
const mongoConnect = require('./databaseconnect/mongoconnect')
const bodyParser = require('body-parser')
const expressSession = require('express-session')
const ejs = require('ejs')
const authMiddleware = require('./middlewares/authMiddleWare')
const redirectIfAuthenticated = require('./middlewares/redirectIfAuthenticatedMiddleware')
const flash = require('connect-flash')

let port = process.env.PORT;

if(port==null || port==""){
  port = 5000
}

mongoConnect()
app.use(expressSession({
  secret: 'my cat'
}))

global.loggedIn = null
app.use('*', (req, res, next)=>{
  loggedIn = req.session.UserId;
  next()
})

app.use(flash())
const validateMiddleware = require('./middlewares/validateMiddleWare')
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))

const checkAuthMiddleware = require('./middlewares/authUserMiddleware')
const fileUpload = require('express-fileupload')
app.use(express.static('./public'))
app.use(fileUpload())
app.use('/posts/store', validateMiddleware)
app.set('view engine', 'ejs')


const homePageController = require('./controllers/home')
app.get('/',  homePageController)

const registerController = require('./controllers/newUser')
app.get('/auth/register', redirectIfAuthenticated, registerController)

const storeUserController = require('./controllers/storeUser')
app.post('/users/register',redirectIfAuthenticated,storeUserController)

//to display login or register page always use /auth/
const userAuthController = require('./controllers/login')
app.get('/auth/login',redirectIfAuthenticated, userAuthController)



const aboutPageController = require('./controllers/about')
app.get('/about', aboutPageController)

const findPageByIdController = require('./controllers/find-page-using-id')
app.get('/post/:id', findPageByIdController)

const newPostContoller = require('./controllers/newPost')
app.get('/posts/new', authMiddleware, newPostContoller)

const savePostsController = require('./controllers/postStore')
app.post('/posts/store', authMiddleware, savePostsController)

const logoutController = require('./controllers/logout')
app.get('/auth/logout', logoutController)


const userLoginController = require('./controllers/loginUser')
app.post('/users/login', userLoginController)

app.use((req, res)=>{
  res.render('404')
})

app.listen(port, ()=>{
    console.log(`server running @ port ${port}`.random)
  })