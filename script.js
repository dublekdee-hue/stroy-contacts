const form = document.querySelector('.box-form');
const inputName = document.querySelector('input[type="text"]');
const inputEmail = document.querySelector('input[type="email"]');
const message = document.querySelector('textarea');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = inputName.value.trim();
    const email = inputEmail.value.trim();
    const messageText = message.value.trim();

    if (name === '' || !email.includes('@') || messageText === '') {
        alert('Заполните форму корректно');
        return;
    }

    alert('Спасибо, ' + name + '! Мы ответим на ' + email);

    inputName.value = '';
    inputEmail.value = '';
    message.value = '';
});