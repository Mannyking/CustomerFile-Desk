const express = require('express');
const fs = require('fs');

// check for and create 'data' directory
const dataDir = './data'
if(!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
    console.log(`Created directory: ${dataDir}`);
}

let app = express()

app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(express.static(__dirname));

app.get('/', (_, response) => response.sendFile(__dirname + "/index.html"));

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


app.post('/deleteCustomer', (request, response) => {
    const customerNum = request.body.customerNum;

    deleteCustomerFile(customerNum, response);
});


app.post('/findCustomer', (request, response) => {
    const customerNum = request.body.customerNum;

    readCustomerFile(customerNum, response);
});

// Function to handle Add
function addCustomerFile(customerID, jsonString, response) {
    const filePath = `./data/${customerID}.txt`

    if (fs.existsSync(filePath)) {
        console.log(`Error: Csutomer ID ${customerID} already exists`);
        return response.send(`Error: Csutomer ID ${customerID} already exists. Record NOT added`);
    }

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
        console.error(`Error: Cannot update. Customer ID ${customerID} file does not exist.`);
        // Return an error message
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

function deleteCustomerFile(customerID, response) {
    const filePath = `./data/${customerID}.txt`;

    if (!fs.existsSync(filePath)) {
        console.log(`Error: Customer ID ${customerNum} not found.`);
        return response.send(`Error: Customer ID ${customerNum} not found. Cannot delete.`);
    }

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


app.listen(7219, () => {
    console.log("Server is running")
});
