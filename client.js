// INFO-6144 - JavaScript Programming

// Author: MANNAN OLOYEDE
// Date: 2025/12/15
// Description: Project 2
// Professor: Jim Cooper

// $(document).ready() ensures the HTML is fully loaded before our script runs.
$(document).ready(function() {
    // Helper Functions
    function clearForm() {
        // selects every text box on the page and sets their value to an empty string
        $('input[type="text"]').val('');
        $('#customerNum').focus()
    }

    // function to gather data from the HTML inputs into a JS onject
    function getFormData() {
        return {
            customerNum: $('#customerNum').val(),
            firstName: $('#firstName').val(),
            lastName: $('#lastName').val(),
            address: $('#address').val(),
            city: $('#city').val(),
            province: $('#province').val(),
            postal: $('#postal').val(),
        };
    }

    // function to validate that no fields are empty
    function validateForm(data) {
        for (let key in data) {
            if (data[key].trim() === "") {
                alert("All fields are required.");
                return false;
            }
        }
        return true;
    }

    // New Button
    // .click() attaches a function to run whenever an element is clicked
    $('#btnNew').click(function() {
        clearForm();
    });

    // Add Button (Create)
    $('#btnAdd').click(function() {
        const customerData = getFormData();

        if (validateForm(customerData)) {
            // jQuery AJAX POST request
            $.post('/addCustomer', customerData, function(response) {
                alert(response); 
            });
        }
    });

    // Update Button
    $('#btnUpdate').click(function() {
        const customerData = getFormData();

        if (validateForm(customerData)) {
            $.post('/updateCustomer', customerData, (response) => {
                alert(response)
            }); 
        }
    });

    // Delete Button
    $('#btnDelete').click(function() {
        const customerNum = $('#customerNum').val();

        if (!customerNum) {
            alert("Please enter a Customer ID to delete");
            return;
        }

        if (confirm("Are you sure you want to delete this customer?")) {
            $.post('/deleteCustomer', { customerNum: customerNum }, (response) => {
                alert(response);
                clearForm();
            });
        }
    });

    // Find Button
    $('#btnFind').click(function() {
        const customerNum = $('#customerNum').val();

        if (!customerNum) {
            alert("Please enter a Customer ID to find")
            return;
        }

        $.post('/findCustomer', { customerNum: customerNum }, (response) => {
            // If the server sent a simple string starting with "Error", show it.
            if (typeof response === 'string' && response.startsWith("Error")) {
                alert(response);
            }
            else {
                // If it's not an error, it's our JSON data.
                // jQuery automatically converts it into a JavaScript Object for us.
                
                // Safety check: If it's still a string, parse it manually.
                const data = (typeof response === 'string') ? JSON.parse(response) : response;

                $('#firstName').val(data.firstName);
                $('#lastName').val(data.lastName);
                $('#address').val(data.address);
                $('#city').val(data.city);
                $('#province').val(data.province);
                $('#postal').val(data.postal);
            }
        });
    });
});
