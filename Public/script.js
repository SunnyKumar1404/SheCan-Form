function submitForm(){

    const name =
    document.getElementById('name').value;

    const email =
    document.getElementById('email').value;

    const message =
    document.getElementById('message').value;

    fetch('/submit', {

        method:'POST',

        headers:{
            'Content-Type':'application/json'
        },

        body: JSON.stringify({
            name,
            email,
            message
        })
    })

    .then(response => response.json())

    .then(data => {

        document.getElementById(
            'result'
        ).innerHTML = data.message;

    })

    .catch(error => {

        document.getElementById(
            'result'
        ).innerHTML =
        'Something went wrong';

        console.log(error);
    });
}