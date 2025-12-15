// INFO-6144 - JavaScript Programming

// Author: MANNAN OLOYEDE
// Date: 2025/12/15
// Description: Project 2
// Professor: Jim Cooper

const express = require('express');
const fs = require('fs');

// Check if the 'data' folder exists. If not, create it.
// fs.existsSync() is "synchronous" (blocking) - it stops the code until it checks.
// We use sync here because the server shouldn't start until this folder exists.
const dataDir = './data'
if(!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
    console.log(`Created directory: ${dataDir}`);
}

let app = express()

// --- Middleware ---
// Middleware functions run before route handlers.

// 1. This parses incoming JSON data (e.g., from an AJAX POST) and puts it into 'request.body'.
app.use(express.json());
// 2. This parses form data (application/x-www-form-urlencoded). 
// 'extended: false' means we use the standard library for parsing strings.
app.use(express.urlencoded({extended: false}));
// 3. This exposes other static files needed by the browser.
app.use(express.static(__dirname));

// the route to serve the initial webpage
app.get('/', (_, response) => response.sendFile(__dirname + "/index.html"));

//route for adding a customer
app.post('/addCustomer', (request, response) => {
    const postBody = request.body;

    const customerNum = postBody.customerNum;

    const customerObj = {
        id: customerNum,
        firstName: postBody.firstName,
        lastName: postBody.lastName,
        address: postBody.address,
        city: postBody.city,
        province: postBody.province,
        postal: postBody.postal
    };

    const formattedString = JSON.stringify(customerObj, null, 2);
    addCustomerFile(customerNum, formattedString, response);
});

//route for updating a customer's info
app.post('/updateCustomer', (request, response) => {
    const postBody = request.body;

    const customerNum = postBody.customerNum;

    const customerObj = {
        id: customerNum,
        firstName: postBody.firstName,
        lastName: postBody.lastName,
        address: postBody.address,
        city: postBody.city,
        province: postBody.province,
        postal: postBody.postal
    };

    const formattedString = JSON.stringify(customerObj, null, 2);
    updateCustomerFile(customerNum, formattedString, response);
});

//route for deleting a customer
app.post('/deleteCustomer', (request, response) => {
    const customerNum = request.body.customerNum;

    deleteCustomerFile(customerNum, response);
});

//route for retrieving a customer
app.post('/findCustomer', (request, response) => {
    const customerNum = request.body.customerNum;

    readCustomerFile(customerNum, response);
});

// Helper Functions

// Function to handle Add
function addCustomerFile(customerID, jsonString, response) {
    const filePath = `./data/${customerID}.txt`

    // prevent overwriting an existing customer on 'Add'.
    if (fs.existsSync(filePath)) {
        console.log(`Error: Customer ID ${customerID} already exists`);
        return response.send(`Error: Customer ID ${customerID} already exists. Record NOT added`);
    }

    // fs.writeFile is "asynchronous". It doesn't stop the server. 
    // It runs the callback function (err) -> { ... } when it finishes.
    fs.writeFile(filePath, jsonString, "utf-8", (err) => {
        if (err) {
            console.error("Error writing file", err);
            response.send("Error saving file");
        }
        else {
            console.log("Successfully created file");
            response.send("File created successfully with user data");
        }
    });
}

// Function to handle Update
function updateCustomerFile(customerID, jsonString, response) {
    const filePath = `./data/${customerID}.txt`;

    if (!fs.existsSync(filePath)) {
        console.error(`Error: Can not update. Customer ID ${customerID} file does not exist.`);
        return response.send(`Error: Customer ID ${customerID} not found. Record NOT updated.`); 
    }

    fs.writeFile(filePath, jsonString, "utf-8", (err) => {
        if (err) {
            console.error("Error writing file", err);
            response.send("Error saving file");
        }
        else {
            console.log("Successfully updated file");
            response.send("File updated successfully with user data");
        }
    });
}

// Function to handle Delete
function deleteCustomerFile(customerID, response) {
    const filePath = `./data/${customerID}.txt`;

    if (!fs.existsSync(filePath)) {
        console.log(`Error: Customer ID ${customerID} not found.`);
        return response.send(`Error: Customer ID ${customerID} not found. Can not delete.`);
    }

    // unlink is used to delete the file
    fs.unlink(filePath, (err) => {
        if (err) {
            console.error("Error deleting file", err);
            response.send("Error deleting file");
        }
        else {
            console.log("Successfully deleted file");
            response.send("File deleted successfully");
        }
    });
}

// Function to handle Find (Read)
function readCustomerFile(customerID, response) {
    const filePath = `./data/${customerID}.txt`;

    if (!fs.existsSync(filePath)) {
        console.log(`Error: Customer ID ${customerID} not found.`);
        return response.send(`Error: Customer ID ${customerID} not found.`);
    }

    fs.readFile(filePath, "utf-8",(err, fileContent) => {
        if (err) {
            console.error("Error reading file", err);
            return response.send("Error reading customer file");
        }
        
        // Send the JSON string back to the client
        console.log("Successfully read file");
        response.header("Content-Type", "application/json");
        response.send(fileContent);
    });
}

// app.listen() starts the server listening on port 7219.
app.listen(3000, () => {
    console.log("Server is running")
});
