const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/submit', (req, res) => {

    const { name, email, message } = req.body;

    const sql =
    'INSERT INTO messages (name,email,message) VALUES (?,?,?)';

    db.query(
        sql,
        [name, email, message],
        (err, result) => {

            if(err){
                console.log(err);

                return res.status(500).json({
                    message:'Database Error'
                });
            }

            console.log("Data Inserted");

            res.json({
                message:'Form Submitted Successfully'
            });
        }
    );
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});