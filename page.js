// Shows one language at a time, and the email address when a visitor asks for it.
// Without JavaScript the English text is shown.

// Language: ?lang= in the address, then the browser's language, then English.
const languages = [...document.querySelectorAll('main[data-lang]')].map((el) => el.dataset.lang);
const titles = { en: document.title, fr: document.body.dataset.titleFr };
const names = { en: 'English', fr: 'Français' };
const wanted = [
  new URLSearchParams(location.search).get('lang'),
  ...navigator.languages.map((l) => l.slice(0, 2).toLowerCase()),
  'en',
];
const lang = wanted.find((l) => languages.includes(l));

document.documentElement.lang = lang;
document.title = titles[lang] || titles.en;
document.querySelectorAll('main[data-lang]').forEach((el) => { el.hidden = el.dataset.lang !== lang; });

const other = languages.find((l) => l !== lang);
const link = document.querySelector('[data-switch]');
if (other && link) {
  link.href = `?lang=${other}`;
  link.lang = other;
  link.textContent = names[other];
  link.hidden = false;
}

// The address is never written in the pages, to keep it from spam crawlers. It is put together
// here from reversed character codes, only when a visitor presses the button.
const parts = [[111, 102, 110, 105], [108, 101, 105, 99, 100, 114, 111, 110], [109, 111, 99]];
document.querySelectorAll('[data-email]').forEach((button) => {
  button.addEventListener('click', (event) => {
    if (!event.isTrusted) return;
    const [user, domain, end] = parts.map((p) => String.fromCharCode(...[...p].reverse()));
    const shown = document.createElement('strong');
    shown.textContent = `${user}@${domain}.${end}`;
    button.replaceWith(shown);
  });
});
