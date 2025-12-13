import express from 'express';
import fs from 'fs'

// check for and create 'data' directory
const dataDir = './data'
if(!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
    console.log(`Created directory: ${dataDir}`);
}

let app = express()

app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.post('/addCustomer', (request, response) => {
    const postBody = request.body;

    const customerObj = {
        id: postBody.id,
        firstName: postBody.firstName,
        lastName: postBody.lastName,
        address: postBody.address,
        city: postBody.city,
        province: postBody.province,
        postal: postBody.postal
    };

    const formattedString = JSON.stringify(customerObj, null, 2);

});


app.post('/updateCustomer', (request, response) => {

});


app.post('/deleteCustomer', (request, response) => {

});


app.post('/findCustomer', (request, response) => {

});



app.listen(7219, () => {
    console.log("Server is running")
});