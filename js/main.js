// Массив с предсказаниями для каждой картинки
const predictions = [
  "<span>В ближайшее время твоя мечта сбудется </span>",
  "<span>Хорошее время, чтобы завершить дела </span>",
  "<span>У тебя все получится </span>",
  "<span>Впереди важные события </span>",
  "<span>В жизни появятся новые друзья </span>"
];

document.addEventListener('DOMContentLoaded', function() {
  // Получаем элементы
  const imageCards = document.querySelectorAll('.footer__heart');
  const predictionArea = document.getElementById('predictionArea');
  const clearButton = document.getElementById('clearButton');

  const triggerDrums = document.querySelectorAll('.header__drum');
  const movingRabbit = document.getElementById('movingRabbit');

  function animateMovingRabbit() {
    // Убираем класс анимации, если он есть
    movingRabbit.classList.remove('animate');

    // Принудительный перезапуск анимации (трюк для повторного запуска)
    void movingRabbit.offsetWidth;

    // Добавляем класс анимации
    movingRabbit.classList.add('animate');

    // Вибрация для мобильных устройств
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
  }

  triggerDrums.forEach(trigger => {
    trigger.addEventListener('click', () => {
      animateMovingRabbit(); // Вызываем одну и ту же функцию
    });
  });

  const field = document.getElementById('footprints');
  const clearFootprints = document.getElementById('clearFootprints');

  let images = [];

  // Картинка (можно заменить на свою)
  const IMG_URL = 'img/footprint.png';

  // Случайный угол от 0 до 360
  function randomAngle() {
      return Math.random() * 360;
  }

  // Добавление картинки
  function addImage(x, y) {
    const rect = field.getBoundingClientRect();
    const posX = x - rect.left - 25;
    const posY = y - rect.top - 25;
    const angle = randomAngle();

    const screenWidth = window.innerWidth;

    let widthFootprint;

    if (screenWidth < 561) {
        widthFootprint = 120;
    } else if (screenWidth < 1281) {
        widthFootprint = 200;
    } else {
        widthFootprint = 250;
    }

    const img = document.createElement('img');
    img.src = IMG_URL;
    img.className = 'footprint';
    img.style.left = posX - widthFootprint / 2 + 'px';
    img.style.top = posY - widthFootprint / 2.5 + 'px';
    img.style.transform = `rotate(${angle}deg)`;

    field.appendChild(img);
    images.push(img);

    // Показываем кнопку очистки
    if (clearFootprints) {
      clearFootprints.style.display = 'inline-block';
    }
  }

  // Клик по полю
  field.addEventListener('click', (e) => {
    addImage(e.clientX, e.clientY);
  });

  // Очистка всех следов
  function clearImages() {
    images.forEach(img => img.remove());
    images = [];
    // Скрываем кнопку очистки
    if (clearFootprints) {
      // clearFootprints.classList.add('hidden');
      clearFootprints.style.display = 'none';
    }
  }

  // Кнопка очистки
  clearFootprints.addEventListener('click', (e) => {
    e.stopPropagation();
    clearImages();
  });

//---------------rabbit--------------------------------------

  const dragArea = document.getElementById('dragArea');
  const dragItems = document.querySelectorAll('.collect-me__drag-item');

  // Адаптив исходного положения элементов

  function updateInlineStylesRabbit(elements) {
    const width = window.innerWidth;
    // const element = document.getElementById('myElement');
    let styleString = [];

    if (width < 360) {
      styleString = [
        'left: 130px; top: 100px;',
        'left: 50px; top: 110px;',
        'left: 120px; top: 160px;',
        'left: 50px; top: 180px;'
      ];
    } else if (width < 461) {
      styleString = [
        'left: 130px; top: 100px;',
        'left: 50px; top: 110px;',
        'left: 290px; top: 100px;',
        'left: 190px; top: 110px;'
      ];
    } else if (width < 781) {
      styleString = [
        'left: 130px; top: 130px;',
        'left: 50px; top: 150px;',
        'left: 290px; top: 120px;',
        'left: 190px; top: 140px;'
      ];
    } else if (width < 1025) {
      styleString = [
        'left: 200px; top: 200px;',
        'left: 100px; top: 250px;',
        'left: 170px; top: 350px;',
        'left: 50px; top: 370px;'
      ];
    } else {
      styleString = [
        'left: 140px; top: 400px;',
        'left: 50px; top: 350px;',
        'left: 230px; top: 520px;',
        'left: 50px; top: 540px;'
      ];
    }
    for (let i = 0; i < 4; i++) {
      elements[i].setAttribute('style', styleString[i]);
    }
  }

  updateInlineStylesRabbit(dragItems);
  window.addEventListener('resize', updateInlineStylesRabbit(dragItems));


  // Функция для каждого элемента
  function makeDraggable(element) {
    let isDragging = false;
    let startMouseX, startMouseY;
    let startLeft, startTop;

    element.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      isDragging = true;

      startMouseX = e.clientX;
      startMouseY = e.clientY;
      startLeft = parseFloat(element.style.left);
      startTop = parseFloat(element.style.top);

      element.classList.add('dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;

      e.preventDefault();

      const dx = e.clientX - startMouseX;
      const dy = e.clientY - startMouseY;

      let newLeft = startLeft + dx;
      let newTop = startTop + dy;

      // Ограничиваем границами
      const maxLeft = dragArea.clientWidth - element.offsetWidth;
      const maxTop = dragArea.clientHeight - element.offsetHeight;

      newLeft = Math.max(0, Math.min(newLeft, maxLeft));
      newTop = Math.max(0, Math.min(newTop, maxTop));

      element.style.left = newLeft + 'px';
      element.style.top = newTop + 'px';
    });

    window.addEventListener('pointerup', () => {
      if (isDragging) {
        isDragging = false;
        element.classList.remove('dragging');
      }
    });

    // Запрещаем стандартное перетаскивание
    element.addEventListener('dragstart', (e) => {
      e.preventDefault();
    });
  }

  // Делаем все картинки перетаскиваемыми
  dragItems.forEach(item => makeDraggable(item));


//----------carrots-------------------------------------------

  // Получаем элементы
  const carrotsArea = document.getElementById('carrotsArea');
  const scoreSpan = document.getElementById('carrotScore');
  const resetCarrotBtn = document.getElementById('resetCarrotBtn');

  // Переменные
  let carrots = [];
  let score = 0;
  let gameInterval = null;

  // Настройки
  function getCarrotSize(screenWidth) {
    if (screenWidth < 621) {
      return 120;
    } else if (screenWidth < 1131) {
      return 150;
    } else {
      return 200;
    }
  }

  let CARROT_SIZE = getCarrotSize(window.innerWidth);

  window.addEventListener('resize', () => {
    CARROT_SIZE = getCarrotSize(window.innerWidth);
  });

  const CARROT_IMG = 'img/carrot.png';

  // Случайный угол от -30 до 30 градусов
  function randomAngle() {
    return (Math.random() * 60) - 30;
  }

  // Случайная горизонтальная позиция
  function randomLeft() {
    const maxLeft = carrotsArea.clientWidth - CARROT_SIZE;
    return Math.random() * maxLeft;
  }

  // Создание морковки
  function createCarrot() {
    const carrot = document.createElement('img');
    carrot.src = CARROT_IMG;
    carrot.className = 'carrot';
    carrot.style.position = 'absolute';
    carrot.style.width = CARROT_SIZE + 'px';
    carrot.style.height = CARROT_SIZE + 'px';
    carrot.style.left = randomLeft() + 'px';
    carrot.style.top = '0px';
    carrot.style.transform = `rotate(${randomAngle()}deg)`;
    carrot.style.cursor = 'pointer';
    carrot.style.filter = 'drop-shadow(0 2px 5px rgba(0,0,0,0.2))';

    // Обработчик клика
    carrot.onclick = () => {
      if (carrot.parentNode) {
        carrot.remove();
        score++;
        scoreSpan.textContent = score;

        // Удаляем из массива
        const index = carrots.indexOf(carrot);
        if (index !== -1) carrots.splice(index, 1);
      }
      // Показываем кнопку очистки
      if (resetCarrotBtn) {
        resetCarrotBtn.style.display = 'inline-block';
      }
    };

    carrotsArea.appendChild(carrot);
    carrots.push(carrot);

    // Анимация падения
    let y = 0;
    const speed = 1 + Math.random() * 2;

    function fall() {
      if (!carrot.parentNode) return;

      y += speed;
      carrot.style.top = y + 'px';

      // Если упала за нижнюю границу
      if (y + CARROT_SIZE >= carrotsArea.clientHeight) {
        carrot.remove();
        const index = carrots.indexOf(carrot);
        if (index !== -1) carrots.splice(index, 1);
        return;
      }

      requestAnimationFrame(fall);
    }

    requestAnimationFrame(fall);
  }

  // Сброс игры
  function resetGame() {
    // Удаляем все морковки
    carrots.forEach(carrot => {
      if (carrot.parentNode) carrot.remove();
    });
    carrots = [];
    score = 0;
    scoreSpan.textContent = score;

    if (resetCarrotBtn) {
      resetCarrotBtn.style.display = 'none';
    }
  }

  // Запуск постоянного появления морковок
  function startGame() {
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(() => {
      createCarrot();
    }, 800);

  }

  // Обработчики
  resetCarrotBtn.addEventListener('click', resetGame);
  startGame();

  // Адаптация при изменении размера окна
  window.addEventListener('resize', () => {
    carrots.forEach(carrot => {
      const currentLeft = parseFloat(carrot.style.left);
      const maxLeft = carrotsArea.clientWidth - CARROT_SIZE;
      if (currentLeft > maxLeft) {
        carrot.style.left = maxLeft + 'px';
      }
    });
  });


//------------------Барабан-----------------------------------

  const initSlider = () => {
  const DEFAULT_SPEED = 3;

  const slider = document.querySelector(".tasks__slider");
  if (!slider) return;

  const wrapper = document.querySelector(".tasks__slider-track");

  wrapper.innerHTML += wrapper.innerHTML;

  let speed = DEFAULT_SPEED;
  let position = 0;
  let stopTimeout = null;
  let isStopped = false;
  let randomNumber = 1500;

  // Функция плавного замедления
  const decelerate = () => {
    speed *= .95;

    if (Math.abs(speed) < 1) {
      speed = 0;
      isStopped = true;
      return;
    }

    requestAnimationFrame(decelerate);
  };

  slider.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isStopped) {
      isStopped = false;
      speed = DEFAULT_SPEED;
    } else {
      randomNumber = Math.round(Math.random() * (3000 - 1500) + 1500);
      speed = DEFAULT_SPEED * 14;
      // Через 2 секунды останавливаем
      stopTimeout = setTimeout(() => {
        decelerate();  // Плавная остановка
      }, randomNumber);
    }

  });

    function animate() {
      position -= speed;

      if (Math.abs(position) >= wrapper.scrollWidth / 2) {
        position = 22;
      }

      wrapper.style.transform = `translateX(${position}px)`;
      requestAnimationFrame(animate);
    }

    animate();
  }

  initSlider();


//---------------notes--------------------------------------

  const dragNotesArea = document.getElementById('dragNotesArea');
  const dragNotes = document.querySelectorAll('.notes__img');
  // console.log(dragNotes);

  //начальное положение
  function updateInlineStyles(notes) {
    const width = window.innerWidth;
    // const element = document.getElementById('myElement');
    let styleString = [];

    if (width < 360) {
      styleString = [
        'left: 10px; bottom: 30px;',
        'left: 60px; bottom: 30px;',
        'left: 90px; bottom: 30px;',
        'left: 140px; bottom: 30px;',
        'left: 170px; bottom: 30px;',
        'left: 220px; bottom: 30px;'
      ];
    } else if (width < 781) {
      styleString = [
        'left: 20px; bottom: 30px;',
        'left: 80px; bottom: 30px;',
        'left: 120px; bottom: 30px;',
        'left: 180px; bottom: 30px;',
        'left: 220px; bottom: 30px;',
        'left: 280px; bottom: 30px;'
      ];
    } else if (width < 961) {
      styleString = [
        'left: 50px; bottom: 40px;',
        'left: 200px; bottom: 40px;',
        'left: 300px; bottom: 40px;',
        'left: 450px; bottom: 40px;',
        'left: 550px; bottom: 40px;',
        'left: 700px; bottom: 40px;'
      ];
    } else if (width < 1280) {
      styleString = [
        'left: 50px; bottom: 80px;',
        'left: 200px; bottom: 80px;',
        'left: 300px; bottom: 80px;',
        'left: 450px; bottom: 80px;',
        'left: 550px; bottom: 80px;',
        'left: 700px; bottom: 80px;'
      ];
    } else {
      styleString = [
        'left: 150px; bottom: 60px;',
        'left: 350px; bottom: 60px;',
        'left: 500px; bottom: 60px;',
        'left: 700px; bottom: 60px;',
        'left: 850px; bottom: 60px;',
        'left: 1050px; bottom: 60px;'
      ];
    }
    for (let i = 0; i < 6; i++) {
      notes[i].setAttribute('style', styleString[i]);
    }

}

  updateInlineStyles(dragNotes);
  window.addEventListener('resize', updateInlineStyles(dragNotes));

  // Функция для каждого элемента
  function makeDraggableNotes(element) {
    let isDragging = false;
    let startMouseX, startMouseY;
    let startLeft, startBottom;

    element.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      isDragging = true;

      startMouseX = e.clientX;
      startMouseY = e.clientY;
      startLeft = parseFloat(element.style.left);
      startBottom = parseFloat(element.style.bottom);

      element.classList.add('dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;

      e.preventDefault();

      const dx = e.clientX - startMouseX;
      const dy = e.clientY - startMouseY;

      let newLeft = startLeft + dx;
      let newBottom = startBottom - dy;

      // Ограничиваем границами
      const maxLeft = dragNotesArea.clientWidth - element.offsetWidth;
      const maxBottom = dragNotesArea.clientHeight - element.offsetHeight;

      newLeft = Math.max(0, Math.min(newLeft, maxLeft));
      newBottom = Math.max(0, Math.min(newBottom, maxBottom));

      element.style.left = newLeft + 'px';
      element.style.bottom = newBottom + 'px';
    });

    window.addEventListener('pointerup', () => {
      if (isDragging) {
        isDragging = false;
        element.classList.remove('dragging');
      }
    });

    // Запрещаем стандартное перетаскивание
    element.addEventListener('dragstart', (e) => {
      e.preventDefault();
    });
  }

  // Делаем все картинки перетаскиваемыми
  dragNotes.forEach(item => makeDraggableNotes(item));



  //------------------Предсказания-----------------------------------

  // Функция для отображения предсказания
  function showPrediction(index) {
    // Получаем текст предсказания
    const predictionText = predictions[index];

    // Создаём элемент с предсказанием
    const predictionElement = document.createElement('p');
    predictionElement.className = 'footer__prediction-text';
    predictionElement.innerHTML += predictionText;

    // Очищаем область предсказаний и добавляем новое
    predictionArea.innerHTML = '';
    predictionArea.appendChild(predictionElement);
    predictionArea.appendChild(clearButton);

    // Убираем активный класс со всех картинок
    imageCards.forEach(card => {
      card.classList.remove('active');
    });

    // Добавляем активный класс на выбранную картинку
    imageCards[index].classList.add('active');

    // Показываем кнопку очистки
    if (clearButton) {
      // clearButton.classList.remove('hidden');
      clearButton.style.display = 'inline-block';
    }
  }

  // Функция для очистки
  function clearPrediction() {
    // Возвращаем placeholder в область предсказаний
    predictionArea.innerHTML = '';

    // Скрываем кнопку очистки
    if (clearButton) {
      clearButton.classList.add('hidden');
    }

    // Убираем активный класс со всех картинок
    imageCards.forEach(card => {
      card.classList.remove('active');
    });
  }

  // Добавляем обработчики кликов на каждую картинку
  imageCards.forEach((card, index) => {
    card.addEventListener('click', function() {
      showPrediction(index);
    });
  });

  clearButton.addEventListener('click', function() {
    clearPrediction();
  });

});
