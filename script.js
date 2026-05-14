const form = document.getElementById('shorten-form');
const urlInput = document.getElementById('url-input');
const errorMessage = document.getElementById('error-message');
const linksList = document.getElementById('links-list');
const storageKey = 'shortly-links';

let savedLinks = [];

function loadLinks() {
  try {
    const stored = localStorage.getItem(storageKey);
    savedLinks = stored ? JSON.parse(stored) : [];
  } catch (error) {
    savedLinks = [];
  }
  renderLinks();
}

function saveLinks() {
  localStorage.setItem(storageKey, JSON.stringify(savedLinks));
}

function setError(message) {
  errorMessage.textContent = message;
  urlInput.classList.toggle('error', Boolean(message));
}

function renderLinks() {
  linksList.innerHTML = '';
  if (savedLinks.length === 0) {
    return;
  }

  savedLinks.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'link-card';

    const linkRow = document.createElement('div');
    linkRow.className = 'link-row';

    const original = document.createElement('p');
    original.textContent = item.originalUrl;
    linkRow.appendChild(original);

    const actionRow = document.createElement('div');
    actionRow.className = 'link-actions';

    const shortUrl = document.createElement('p');
    shortUrl.className = 'short-link';
    shortUrl.textContent = item.shortUrl;
    actionRow.appendChild(shortUrl);

    const copyButton = document.createElement('button');
    copyButton.className = 'copy-button';
    copyButton.type = 'button';
    copyButton.textContent = 'Copy';
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(item.shortUrl);
        document.querySelectorAll('.copy-button').forEach((button) => {
          button.classList.remove('copied');
          button.textContent = 'Copy';
        });
        copyButton.classList.add('copied');
        copyButton.textContent = 'Copied!';
      } catch (err) {
        copyButton.textContent = 'Unable to copy';
      }
    });
    actionRow.appendChild(copyButton);

    card.appendChild(linkRow);
    card.appendChild(actionRow);
    linksList.appendChild(card);
  });
}

function normalizeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function validateUrl(value) {
  try {
    const normalized = normalizeUrl(value);
    const url = new URL(normalized);
    return url.protocol === 'http:' || url.protocol === 'https:' ? normalized : '';
  } catch {
    return '';
  }
}

const supportedUrls = {
  'flipkart.com': 'https://short.ly/fpkrt',
  'www.flipkart.com': 'https://short.ly/fpkrt',
  'google.com': 'https://short.ly/gogle',
  'www.google.com': 'https://short.ly/gogle',
  'example.com': 'https://short.ly/exmpl',
  'www.example.com': 'https://short.ly/exmpl',
  'github.com': 'https://short.ly/ghub',
  'www.github.com': 'https://short.ly/ghub',
  'youtube.com': 'https://short.ly/ytbe',
  'www.youtube.com': 'https://short.ly/ytbe',
};

function getShortUrl(url) {
  const parsed = new URL(url);
  const hostname = parsed.hostname.toLowerCase();
  return supportedUrls[hostname] || supportedUrls[hostname.replace(/^www\./, '')] || null;
}

async function shortenUrl(url) {
  const shortUrl = getShortUrl(url);
  if (!shortUrl) {
    throw new Error('URL is not supported by this demo.');
  }
  return shortUrl;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  setError('');

  const rawValue = urlInput.value;
  const urlValue = validateUrl(rawValue);
  if (!urlValue) {
    setError('Please enter a valid URL');
    return;
  }

  try {
    const shortUrl = await shortenUrl(urlValue);
    savedLinks.unshift({ originalUrl: urlValue, shortUrl });
    saveLinks();
    renderLinks();
    urlInput.value = '';
  } catch (error) {
    console.error(error);
    setError('This URL is not supported. Use one of the example domains above.');
  }
});

window.addEventListener('DOMContentLoaded', loadLinks);
