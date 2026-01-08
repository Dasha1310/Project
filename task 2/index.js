'use strict';

const usersContainer = document.getElementById('users-container');

fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => {
        users.forEach(user => {

            const userDiv = document.createElement('div');
            userDiv.className = 'user-block';

            const idP = document.createElement('p');
            idP.innerText = 'ID: ' + user.id;

            const nameP = document.createElement('p');
            nameP.innerText = 'Name: ' + user.name;

            const link = document.createElement('a');
            link.innerText = 'User details';
            link.href = 'user-details.html?userId=' + user.id;
            link.className = 'btn';

            userDiv.append(idP, nameP, link);
            usersContainer.appendChild(userDiv);
        });
    })
    .catch(error => {
        console.error(error);
        usersContainer.innerText = 'Error loading users';
    });