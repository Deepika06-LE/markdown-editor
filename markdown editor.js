const input = document.getElementById('markdown-input');
const preview = document.getElementById('markdown-preview');

input.addEventListener('input', () => {
  preview.innerHTML = marked.parse(input.value);
});
