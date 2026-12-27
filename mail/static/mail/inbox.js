document.addEventListener('DOMContentLoaded', function() {

  // Use buttons to toggle between views
  document.body.style.backgroundColor = "FAFAFA";
  document.querySelector('#inbox').addEventListener('click', () => load_mailbox('inbox'));
  document.querySelector('#sent').addEventListener('click', () => load_mailbox('sent'));
  document.querySelector('#archived').addEventListener('click', () => load_mailbox('archive'));
  document.querySelector('#compose').addEventListener('click', compose_email);
  document.querySelector('#compose-form').addEventListener('submit', post_compose);

  // By default, load the inbox
  load_mailbox('inbox');
});

function post_compose() {
  console.log("hello");
  document.querySelector('#inbox').innerHTML = "Test";
  fetch('/emails', {
    method: 'POST',
    body: JSON.stringify({
      recipients: document.querySelector('#compose-recipients').value,
      subject: document.querySelector('#compose-subject').value,
      body: document.querySelector('#compose-body').value
    })
  })
  .then(response => response.json())
  .then(result => {
    console.log(result);
  });
  load_mailbox('sent');
}

function compose_email() {

  // Show compose view and hide other views
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'block';
  document.querySelector('#container').style.display = 'none';
  document.querySelector('#email').style.display = 'none';

  // Clear out composition fields
  document.querySelector('#compose-recipients').value = '';
  document.querySelector('#compose-subject').value = '';
  document.querySelector('#compose-body').value = '';
}

function load_page(id) {
  //HIDE OTHER VIEWS
  document.querySelector('#container').style.display = 'none';
  document.querySelector('#email').style.display = 'block';
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'none';
  fetch(`/emails/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      read: true
    })
  });
  fetch(`/emails/${id}`)
  .then(response => response.json())
  .then(email => {
    //CREATE ELEMENT
    element = document.createElement('div');
    title = document.createElement('h1');
    title.innerHTML = email.subject;
    subtitle = document.createElement('h2');
    subtitle.innerHTML = `From ${email.sender} to ${email.recipients}`;
    timestamp = document.createElement('h3');
    timestamp.innerHTML = email.timestamp;
    body = document.createElement('p');
    body.innerHTML = email.body;
    //APPEND ALL
    element.appendChild(title);
    element.appendChild(subtitle);
    element.appendChild(timestamp);
    element.appendChild(body);
    document.querySelector('#email').appendChild(element);
  });
}

function load_mailbox(mailbox) {

  // Show the mailbox and hide other views
  document.querySelector('#emails-view').style.display = 'block';
  document.querySelector('#compose-view').style.display = 'none';
  document.querySelector('#container').style.display = 'block';
  document.querySelector('#email').style.display = 'none';

  // Show the mailbox name
  document.querySelector('#emails-view').innerHTML = `<h3>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>`;
  document.querySelector('#container').innerHTML = "";

     fetch(`/emails/${mailbox}`)
     .then(response => response.json())
     .then(emails => {
       console.log(emails);
       emails.forEach(email => {
        //CARD
        let card = document.createElement('div');
        card.classList.add('card');
        email.read ? card.style.backgroundColor = "#B0BEC5" : card.style.backgroundColor="FFFFFF";
        // CARD BODY
        let div = document.createElement('div');
        div.classList.add('card-body');
        card.appendChild(div)
        // TITLE
        let title = document.createElement('h5');
        title.classList.add('card-title');
        title.innerHTML = email.subject;
        div.appendChild(title)
        //SUBTITLE
        let sub = document.createElement('h6');
        sub.classList.add('card-subtitle');
        sub.innerHTML = email.sender;
        div.appendChild(sub);
        //CONTENT
        let content = document.createElement('p');
        content.classList.add('card-text');
        content.innerHTML = email.timestamp;
        div.appendChild(content);
        //EVENT
        document.querySelector('#container').append(card);
        card.addEventListener('click', () => load_page(email.id));
       })
     });
}

