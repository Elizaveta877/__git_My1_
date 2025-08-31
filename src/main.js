import './style.css'

const switchToggle = document.querySelector('#switch-toggle');

// Отримуємо початковий стан теми з localStorage
let isDarkmode = localStorage.getItem('isDarkmode') === 'true';

const darkIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 0118.646 6.646 9 9 0 003.646 9.003 9.003 9.003 0 008.354 20.354 5.646z" />
</svg>`;

const lightIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12h3m15.364 6.364L20.707 17.707M6.343 6.343l-.707-.707M6.343 17.657l-.707.707M16 12a4 4 0 01-8 0 4 4 0 018 0z" />
</svg>`;
// Функція для зміни теми та оновлення вигляду перемикача
function switchTheme() {
  // Встановлюємо/видаляємо клас dark на html елементі
  if (isDarkmode) {
    document.documentElement.classList.add('dark');
    switchToggle.classList.remove('bg-yellow-500', '-translate-x-2');
    switchToggle.classList.add('bg-gray-700', 'translate-x-full');
    switchToggle.innerHTML = darkIcon;
  } else {
    document.documentElement.classList.remove('dark');
    switchToggle.classList.remove('bg-gray-700', 'translate-x-full');
    switchToggle.classList.add('bg-yellow-500', '-translate-x-2');
    switchToggle.innerHTML = lightIcon;
  }
}
// Функція для перемикання стану теми
function toggleTheme() {
  isDarkmode = !isDarkmode;
  localStorage.setItem('isDarkmode', isDarkmode);
  switchTheme();
}

document.addEventListener('DOMContentLoaded', () => {
  const switchButton = document.getElementById('switch-button');

  if (switchButton && switchToggle) {
    // Додаємо слухач обробки кліку на кнопку
    switchButton.addEventListener('click', toggleTheme);
  }

  // Встановлюємо початковий стан теми
  switchTheme();
});

