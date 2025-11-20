  const usersContainer = document.getElementById('users');
    const loadingElem = document.getElementById('loading');
    const errorElem = document.getElementById('error');

    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        if (!response.ok) {
          throw new Error('Ошибка HTTP: ' + response.status);
        }
        return response.json();
      })
      .then(users => {
        loadingElem.style.display = 'none';

        users.forEach(user => {
          const card = document.createElement('div');
          card.className = 'user-card';
          const { id, username, email, address, phone, company } = user;

          card.innerHTML = `
            <div class="user-id">ID: ${id}</div>
            <div class="user-username">${username}</div>
            <div class="user-field">
              <span class="label">Email:</span> ${email}
            </div>
            <div class="user-field">
              <span class="label">Город:</span> ${address?.city || '-'}
            </div>
            <div class="user-field">
              <span class="label">Телефон:</span> ${phone}
            </div>
            <div class="user-field">
              <span class="label">Компания:</span> ${company?.name || '-'}
            </div>
          `;
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => {
      console.log(users); 
    });
          usersContainer.appendChild(card);
        });
      })
      .catch(error => {
        loadingElem.style.display = 'none';
        errorElem.style.display = 'block';
        errorElem.textContent = 'Произошла ошибка при загрузке пользователей: ' + error.message;
        console.error(error);
      });