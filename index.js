
/*Her defineres regler for  at kontakt-skjemaet og response boksen/klassen skal fungere*/

/*Her definerer jeg at dwt skal skje noe ved en spesifik handling, at det ikke skal skje dersom noen av feltene i kontakt skjemaet er tomme og at det som står i feltene som brukeren har skrevet inn er det som skal stå ved siden av orginal navnet på feltet*/

function submitForm(event){
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    /*Her defineres regler for  at det skal gå ann å skrive inn i feltene med store bokstaver*/

    const responseDiv = document.getElementById('response');
    responseDiv.innerHTML = `<strong>Name:</strong> ${name}<br>
    <strong>E-post:</strong> ${email}<br>
    <strong>Melding:</strong> ${message}<br>`;
}
