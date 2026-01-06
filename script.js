const btn = document.getElementById('changeBtn');
const title = document.getElementById('title');

btn.addEventListener('click', () => {
    title.style.color = title.style.color === 'red' ? 'blue' : 'red';
});
