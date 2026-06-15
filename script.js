let text = document.querySelector('.text');
let spans = text.innerText.split('').map((letter, i) => {
    // Correção: Usando aspas simples consistentes dentro do HTML
    return `<span style='transition-delay:${i * 40}ms; filter:hue-rotate(${i * 30}deg);'>${letter}</span>`;
}).join('');

text.innerHTML = spans;
console.log(spans);
