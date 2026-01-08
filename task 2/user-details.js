'use strict';

const params = new URLSearchParams(window.location.search);
const userId = params.get('userId');

const userContainer = document.getElementById('user-container');
const postsContainer = document.getElementById('posts-container');
const loadPostsBtn = document.getElementById('load-posts-btn');

if (!userId) {
    userContainer.innerText = 'Користувача не знайдено';
} else {

    function renderObject(obj, parent) {
        for (const key in obj) {
            const value = obj[key];

            if (typeof value === 'object' && value !== null) {
                const title = document.createElement('p');
                title.innerHTML = '<strong>' + key + ':</strong>';
                parent.appendChild(title);

                renderObject(value, parent);
            } else {
                const p = document.createElement('p');
                p.innerText = key + ': ' + value;
                parent.appendChild(p);
            }
        }
    }

    fetch('https://jsonplaceholder.typicode.com/users/' + userId)
        .then(response => response.json())
        .then(user => {
            userContainer.innerHTML = '';
            renderObject(user, userContainer);
        })
        .catch(error => {
            console.error(error);
            userContainer.innerText = 'Помилка завантаження користувача';
        });

    loadPostsBtn.onclick = function () {
        postsContainer.innerHTML = '';

        fetch('https://jsonplaceholder.typicode.com/users/' + userId + '/posts')
            .then(response => response.json())
            .then(posts => {
                posts.forEach(post => {
                    const postDiv = document.createElement('div');
                    postDiv.className = 'post-block';

                    const title = document.createElement('p');
                    title.innerText = post.title;

                    const link = document.createElement('a');
                    link.innerText = 'Деталі поста';
                    link.href = 'post-details.html?postId=' + post.id;
                    link.className = 'btn';

                    postDiv.append(title, link);
                    postsContainer.appendChild(postDiv);
                });
            })
            .catch(error => {
                console.error(error);
                postsContainer.innerText = 'Помилка завантаження постів';
            });
    };
}