$(document).ready(function() {
    function clearForm() {
        $('input[type="text"]').val('');
        $('#customerNum').focus()
    }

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

    $('#buttonUpdate').click(function() {
        const customerData = getFormData();

        if (validateForm(customerData)) {
            $.post('/updateCustomer', customerData, (response) => {
                alert(response)
            }); 
        }
    });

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

    $('#btnFind').click(function() {
        const customerNum = $('#customerNum').val();

        if (!customerNum) {
            alert("Please enter a Customer ID to find")
        }

        $.post('/findCustomer', { customerNum: customerNum }, (response) => {
            if (typeof response === 'string' && response.startsWith("Error")) {
                alert(response);
            }
            else {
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
