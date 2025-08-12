const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
const port = 8080;



app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => res.send('Hello Stranger, please navigate to /login!'))

app.get('/login', (req, res) => {
    res.send(`
        <form action="/login" method="POST">
        <input type="text" id="name" name="name" required>
        <button type="submit">login</button>
        </form>

        After Logging in, please navigate to /home
        `)
})

app.post("/login", (req, res) => {
    const name = req.body.name;
    if (!name) {
        return res.send("please login")
    }
    res.cookie("name", name, { maxAge: 90000, httpOnly: true })
    res.send(`cookie has been set for ${name}`)
})

app.get('/home', (req, res) => {
    const name = req.cookies.name
    if (name) {
        res.send(`welcome ${name}`)
    } else {
        res.send("cookie did not work")
    }
})


app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`))




// app.get('/', function (req, res) {

//     // define cookie attributes
//     var opts = {
//         maxAge: 900000,
//         httpOnly: true,
//         sameSite: 'strict',
//     };

//     // add a cookie to the response
//     res.cookie('some_name', 'some_value', opts);

//     // add another cookie
//     res.cookie('another_name', 'neato_value', opts);

//     // send our response with the cookies in the header
//     res.send('Hello world!!!');
// })