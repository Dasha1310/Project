'use strict';

const params = new URLSearchParams(window.location.search);
const postId = params.get('postId');

const postContainer = document.getElementById('post-container');
const commentsContainer = document.getElementById('comments-container');

if (!postId) {
    postContainer.innerText = 'Пост не знайдено';
} else {

    fetch('https://jsonplaceholder.typicode.com/posts/' + postId)
        .then(response => response.json())
        .then(post => {
            for (const key in post) {
                const p = document.createElement('p');
                p.innerText = key + ': ' + post[key];
                postContainer.appendChild(p);
            }
        })
        .catch(error => {
            console.error(error);
            postContainer.innerText = 'Помилка завантаження поста';
        });

    fetch('https://jsonplaceholder.typicode.com/posts/' + postId + '/comments')
        .then(response => response.json())
        .then(comments => {
            comments.forEach(comment => {
                const commentDiv = document.createElement('div');
                commentDiv.className = 'comment-block';

                const idP = document.createElement('p');
                idP.innerText = 'ID: ' + comment.id;

                const nameP = document.createElement('p');
                nameP.innerText = 'Імʼя: ' + comment.name;

                const emailP = document.createElement('p');
                emailP.innerText = 'Email: ' + comment.email;

                const bodyP = document.createElement('p');
                bodyP.innerText = comment.body;

                commentDiv.append(idP, nameP, emailP, bodyP);
                commentsContainer.appendChild(commentDiv);
            });
        })
        .catch(error => {
            console.error(error);
            commentsContainer.innerText = 'Помилка завантаження коментарів';
        });
}