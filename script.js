
//checking mail
function checkmail() {
    let email = document.getElementById('email').value;
    document.getElementById('message').style.color = 'red'

    if (email.includes('@') && email.includes('.') && email.length > 2) {
        document.getElementById('message').innerHTML =
            `<p style='color:green'>All good to go</p>`

        return true
    }
    else {
        document.getElementById('message').innerHTML =
            `<p>Make sure email is more than 3 characters and has @ and a .</p>`


    }

}

// checking password

function checkpass() {
    let pass = document.getElementById('pass').value;
    document.getElementById('message2').style.color = 'red'

    if (pass.length > 8) {
        document.getElementById('message2').innerHTML =
            `<p style='color:green'>All good to go</p>`

        return true
    }
    else {
        document.getElementById('message2').innerHTML =
            `<p>Make sure password is more than 8 characters.</p>`

    }

}

//sumbmission
document.getElementById("button").addEventListener("click", () => {

    if (checkmail() && checkpass()) {
        if (confirm("Are you sure you want to submit?")) {
            alert("Submitted successfully");
        }
            document.querySelector("form").reset();
            document.getElementById('message').innerHTML = ''
            document.getElementById('message2').innerHTML = ''
        
    }

});




