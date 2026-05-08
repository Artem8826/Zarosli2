document.addEventListener('DOMContentLoaded', () => {

  // ==================== КАЛЬКУЛЯТОР СТОИМОСТИ ====================
  const areaButtons = document.querySelectorAll('#areaGroup .calc-btn');
  const typeButtons = document.querySelectorAll('#typeGroup .calc-btn');
  const resultDiv = document.getElementById('priceResult');

  let area = 5;      // значение по умолчанию (до 5 соток)
  let type = 'light'; // тип зарослей по умолчанию

  /**
   * Обновляет текст с примерной стоимостью
   */
  function updatePrice() {
    const basePrice = area * 7000;

    let multiplier = 1;
    if (type === 'medium') multiplier = 1.5;
    if (type === 'hard') multiplier = 2.2;

    const minPrice = Math.round(basePrice * 0.85 * multiplier);
    const maxPrice = Math.round(basePrice * multiplier);

    resultDiv.innerText = `от ${minPrice.toLocaleString()} до ${maxPrice.toLocaleString()} ₽`;
  }

  // Обработчики для кнопок площади
  areaButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      areaButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      area = parseInt(this.dataset.area);
      updatePrice();
    });
  });

  // Обработчики для кнопок типа зарослей
  typeButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      typeButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      type = this.dataset.type;
      updatePrice();
    });
  });

  // Инициализация цены при загрузке
  updatePrice();


  // ==================== ТАЙМЕР ОБРАТНОГО ОТСЧЁТА ====================
  const deadline = new Date();
  deadline.setDate(deadline.getDate() + 3); // акция действует 3 дня

  const offerDateEl = document.getElementById('offerDate');
  offerDateEl.innerText = deadline.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const countdownEl = document.getElementById('countdown');

  function updateTimer() {
    const diff = deadline - new Date();

    if (diff <= 0) {
      countdownEl.innerText = '00:00:00';
      return;
    }

    const hours = Math.floor(diff / 3_600_000);
    const minutes = Math.floor((diff % 3_600_000) / 60_000);
    const seconds = Math.floor((diff % 60_000) / 1000);

    countdownEl.innerText =
      `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  updateTimer();
  setInterval(updateTimer, 1000);


  // ==================== ПЛАВНЫЙ СКРОЛЛ ДЛЯ ЯКОРНЫХ ССЫЛОК ====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return; // пропускаем ссылки-заглушки

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});