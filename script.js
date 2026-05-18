const modeButtons = document.querySelectorAll('.mode-button');
const modeInfo = document.getElementById('modeInfo');

const modeContent = {
  'Ліс': {
    title: 'Режим «Ліс»',
    description: 'Заспокійливе зелене освітлення, звуки природи, спів птахів та шум листя. Ідеально для відпочинку й відновлення.'
  },
  'Дощ': {
    title: 'Режим «Дощ»',
    description: 'Приглушене синє світло, звуки грози та проєкції водяних крапель на стінах для атмосфери затишного усамітнення.'
  },
  'Сніг': {
    title: 'Режим «Сніг»',
    description: 'Холодне біло-блакитне освітлення та ефект зимової свіжості, що допомагає сфокусуватися або освіжитися після важкого дня.'
  }
};

modeButtons.forEach(button => {
  button.addEventListener('click', () => {
    modeButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const mode = button.dataset.mode;
    const info = modeContent[mode];
    modeInfo.innerHTML = `<h3>${info.title}</h3><p>${info.description}</p>`;
  });
});
