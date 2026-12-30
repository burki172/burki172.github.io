const scene = document.querySelector('figure');
const choices = document.querySelectorAll('.choices button');
const again = document.querySelector('#again');
const result = document.querySelector('#result');
function reset() {
  scene.classList.remove('reveal');
  for (const option of choices) option.setAttribute('aria-pressed','false');
  result.replaceChildren();
  again.hidden = true;
}
for (const option of choices) {
  option.addEventListener('click', () => {
    reset();
    option.setAttribute('aria-pressed','true');
    scene.classList.add('reveal');
    const title = document.createElement('strong');
    title.textContent = option.classList.contains('correct') ? 'Bildin, çapları eşit!' : 'İki dairenin çapı eşit.';
    result.append(title, " A, çevresindeki küçük mavi daireler yüzünden daha büyük görünebilir. Buna Ebbinghaus yanılsaması denir.");
    again.hidden = false;
  });
}
again.addEventListener('click', () => { reset(); choices[0].focus(); });
