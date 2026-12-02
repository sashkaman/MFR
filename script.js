const themeToggle = document.querySelector('#themeToggle');
const copyButton = document.querySelector('#copyEmail');
const copyStatus = document.querySelector('#copyStatus');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.textContent = isDark ? '☾' : '☼';
  themeToggle.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
});

copyButton.addEventListener('click', async () => {
  const email = 'rzn.russia4912@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = 'Email скопирован.';
  } catch {
    copyStatus.textContent = `Скопируйте адрес: ${email}`;
  }
});
