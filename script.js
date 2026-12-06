// === ДАННЫЕ КУРСА (7 модулей, 19 занятий) ===
const courseData = [
  {
    id: 0,
    title: "HTML и структура страницы",
    lessons: [
      { 
        id: "1-1", title: "Структура HTML-документа", time: "20 минут", 
        video: "https://rutube.ru/play/embed/977464839ea076d1c2573fda021fe3d3", 
        content: `
          <p>HTML задаёт структуру страницы. В начале документа указывают <code>&lt;!DOCTYPE html&gt;</code>, затем корневой элемент <code>&lt;html lang="ru"&gt;</code>.</p>
          <ul>
            <li><code>&lt;head&gt;</code> содержит кодировку, viewport, title и подключение стилей.</li>
            <li><code>&lt;body&gt;</code> содержит всё видимое содержимое страницы.</li>
            <li>Атрибут <code>alt</code> описывает изображение, а <code>src</code> указывает путь к нему.</li>
          </ul>
          <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="ru"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;title&gt;Мой сайт&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Привет, мир!&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
        `, 
        task: "Создай index.html с корректной структурой. Добавь заголовок h1, абзац и изображение с осмысленным alt. Проверь страницу в браузере." 
      },
      { 
        id: "1-2", title: "Теги, вложенность и элементы", time: "25 минут", 
        video: "https://rutube.ru/play/embed/9416ada4282ff84382b744f08b3ea831", 
        content: `
          <p>Теги задают смысл и структуру содержимого. Блочные элементы обычно начинаются с новой строки и занимают доступную ширину. Строчные располагаются внутри текстового потока.</p>
          <ul>
            <li><code>&lt;div&gt;</code> — блочный контейнер без собственного смыслового значения.</li>
            <li><code>&lt;span&gt;</code> — строчный контейнер.</li>
            <li>Вложенные теги должны закрываться в обратном порядке относительно открытия.</li>
          </ul>
          <pre><code>&lt;p&gt;Текст с &lt;strong&gt;жирным&lt;/strong&gt; и &lt;em&gt;курсивом&lt;/em&gt;.&lt;/p&gt;</code></pre>
        `, 
        task: "Сверстай карточку статьи: заголовок, абзац, список из трёх пунктов и ссылку. Проверь корректность вложенности тегов." 
      }
    ]
  },
  {
    id: 1,
    title: "Основы JavaScript",
    lessons: [
      { 
        id: "2-1", title: "JavaScript: переменные и типы данных", time: "25 минут", 
        video: "https://rutube.ru/play/embed/d1da5a25cc60790dc3d84f0619c4dbee", 
        content: `
          <p>JavaScript выполняется в браузере и добавляет странице поведение: реагирует на клики, меняет HTML и CSS, проверяет формы и загружает данные.</p>
          <ul>
            <li><code>const</code> — значение переменной не переназначается.</li>
            <li><code>let</code> — значение можно менять.</li>
            <li>Типы данных: строка, число, boolean, null, undefined, объект и массив.</li>
          </ul>
          <pre><code>const title = 'Мой сайт';
let count = 0;
count = count + 1;
const skills = ['HTML', 'CSS', 'JS'];
console.log(title, count, skills);</code></pre>
        `, 
        task: "Создай переменные для названия сайта, количества страниц и списка из трёх технологий. Выведи их в консоль и попробуй изменить let-переменную." 
      },
      { 
        id: "2-2", title: "Условия и подключение скрипта", time: "20 минут", 
        video: "https://rutube.ru/play/embed/04566b9d69a3a0f38ace2c16b3e2aa0d", 
        content: `
          <p>Скрипт обычно подключают отдельным файлом. Атрибут <code>defer</code> откладывает выполнение до построения HTML-дерева DOM.</p>
          <p>Условия <code>if</code>, <code>else if</code> и <code>else</code> позволяют выполнять разные блоки кода в зависимости от значения.</p>
          <pre><code>const hour = 14;
if (hour &lt; 12) {
  console.log('Доброе утро');
} else if (hour &lt; 18) {
  console.log('Добрый день');
} else {
  console.log('Добрый вечер');
}</code></pre>
        `, 
        task: "Подключи script.js через defer. Напиши условие, которое выводит разное сообщение для утра, дня и вечера." 
      }
    ]
  },
  {
    id: 2,
    title: "Веб-разработка и публикация",
    lessons: [
      { 
        id: "3-1", title: "Как устроена веб-разработка", time: "25 минут", 
        video: "https://rutube.ru/play/embed/e2e05468ab217d7445ae76b91cbcf499", 
        content: `
          <p>Веб-разработка — процесс создания сайтов и веб-приложений от идеи и дизайна до публикации и поддержки.</p>
          <ul>
            <li>Frontend — то, что видит пользователь.</li>
            <li>Backend — логика и данные на сервере.</li>
            <li>Инфраструктура — серверы, домены и сети.</li>
          </ul>
          <p>Когда пользователь вводит адрес, браузер обращается к DNS, получает IP-адрес, устанавливает соединение, отправляет HTTP-запрос и получает ответ с кодом страницы.</p>
        `, 
        task: "Нарисуй или опиши путь открытия сайта из 6–8 шагов: от ввода адреса до отображения страницы в браузере." 
      },
      { 
        id: "3-2", title: "Публикация сайта: домены и хостинг", time: "30 минут", 
        video: "https://rutube.ru/play/embed/594ce38eb1ccd2d0d5ada618de1fd66d", 
        content: `
          <p>Публикация сайта — размещение файлов на сервере, доступном из интернета. Статический хостинг отдаёт готовые HTML, CSS и JS-файлы.</p>
          <ul>
            <li>URL состоит из протокола, домена, пути, параметров и якоря.</li>
            <li>DNS связывает доменное имя с IP-адресом.</li>
            <li>HTTPS добавляет шифрование к HTTP.</li>
            <li>200 — успешно; 301/302 — перенаправление; 403 — доступ запрещён; 404 — не найдено; 500 — ошибка сервера.</li>
          </ul>
        `, 
        task: "Разбери любой адрес сайта на протокол, домен, путь и параметры. Затем объясни разницу между HTTP и HTTPS и значения кодов 200, 404 и 500." 
      },
      { 
        id: "3-3", title: "Публикация сайта на GitHub Pages", time: "30 минут", 
        video: "https://rutube.ru/play/embed/594ce38eb1ccd2d0d5ada618de1fd66d", 
        content: `
          <p>GitHub Pages — бесплатный хостинг статических сайтов прямо из репозитория GitHub. Идеально для портфолио, лендингов и учебных проектов.</p>
          <p><strong>Пошаговый алгоритм:</strong></p>
          <ol>
            <li>Создайте аккаунт на github.com.</li>
            <li>Создайте новый репозиторий. Имя: <code>username.github.io</code> (для главного сайта) или любое (для проекта).</li>
            <li>Загрузите файлы <code>index.html</code>, <code>style.css</code>, <code>script.js</code> в корень репозитория.</li>
            <li>Перейдите: Settings → Pages.</li>
            <li>В разделе Source выберите ветку <code>main</code> и папку <code>/root</code>. Нажмите Save.</li>
            <li>Через 1–2 минуты сайт будет доступен по адресу <code>https://username.github.io/repo-name/</code>.</li>
          </ol>
        `, 
        task: "Опубликуйте любой свой статический сайт (можно из предыдущих заданий) на GitHub Pages. Пришлите ссылку на репозиторий и на работающий сайт." 
      },
      { 
        id: "3-4", title: "Локальный сервер", time: "25 минут", 
        video: "https://rutube.ru/play/embed/e2e05468ab217d7445ae76b91cbcf499", 
        content: `
          <p>Зачем нужен локальный сервер? Если вы открываете <code>index.html</code> двойным кликом, браузер использует протокол <code>file://</code>. Это ломает <code>fetch()</code>, модули JS, cookies и относительные пути.</p>
          <p>Локальный сервер запускает файлы через <code>http://localhost</code> — как настоящий сайт.</p>
          <ul>
            <li><strong>Live Server (VS Code)</strong> — расширение, самый простой вариант для статики.</li>
            <li><strong>XAMPP</strong> — Apache + PHP + MySQL в одном установщике. Кроссплатформенный.</li>
            <li><strong>OpenServer</strong> — популярный в СНГ, Windows-only, с удобным треем.</li>
          </ul>
        `, 
        task: "Установите Live Server (или XAMPP) и запустите свой учебный проект через http://localhost. Сравните: что изменилось по сравнению с открытием файла напрямую?" 
      }
    ]
  },
  {
    id: 3,
    title: "API, JSON и Fetch",
    lessons: [
      { 
        id: "4-1", title: "Данные с сервера: API и JSON", time: "30 минут", 
        video: "https://rutube.ru/play/embed/22efdc6e1ab9c26fbf955ea8ee91ae2c", 
        content: `
          <p>API — интерфейс, через который программа обращается к сервису за данными или услугами. Запрос содержит метод, URL, заголовки и иногда тело.</p>
          <ul>
            <li>GET — получить данные.</li>
            <li>POST — создать данные.</li>
            <li>PUT/PATCH — обновить.</li>
            <li>DELETE — удалить.</li>
          </ul>
          <p>JSON — общий формат обмена. Ключи и строки записываются в двойных кавычках; числа, true, false и null — без кавычек.</p>
          <pre><code>const json = '{"name":"Ардан","age":17}';
const user = JSON.parse(json);
const text = JSON.stringify(user);</code></pre>
        `, 
        task: "Создай JSON-объект пользователя с полями name, age и skills. Преобразуй JSON-строку в объект через JSON.parse, затем обратно через JSON.stringify." 
      },
      { 
        id: "4-2", title: "Fetch, промисы и async/await", time: "30 минут", 
        video: "https://rutube.ru/play/embed/22efdc6e1ab9c26fbf955ea8ee91ae2c", 
        content: `
          <p><code>fetch()</code> отправляет запрос и возвращает Promise — обещание результата в будущем.</p>
          <p>Сначала ожидаем ответ, затем отдельно читаем тело ответа методом <code>json()</code>. Для этого удобно использовать async/await.</p>
          <pre><code>async function loadUser() {
  const response = await fetch('https://api.github.com/users/octocat');
  const data = await response.json();
  console.log(data);
}
loadUser();</code></pre>
        `, 
        task: "Сделай GET-запрос к https://api.github.com/users/octocat. Выведи в консоль login и public_repos. Добавь текст загрузки на время запроса." 
      },
      { 
        id: "4-3", title: "HTTP-заголовки и CORS", time: "25 минут", 
        video: "https://rutube.ru/play/embed/ff1b418d376c904218d400eb63ba5c5f", 
        content: `
          <p>HTTP-заголовки — метаданные запроса и ответа. Они не видны пользователю, но управляют кэшем, типом данных, авторизацией и безопасностью.</p>
          <p><strong>Заголовки запроса (клиент → сервер):</strong></p>
          <ul>
            <li><code>Accept</code> — какой тип данных ожидаем (<code>application/json</code>).</li>
            <li><code>Authorization</code> — токен или логин/пароль.</li>
            <li><code>Content-Type</code> — тип тела запроса (при POST).</li>
          </ul>
          <p><strong>CORS</strong> — механизм безопасности браузера. По умолчанию JS с сайта <code>site-a.ru</code> не может читать ответ с <code>api.site-b.ru</code>, если сервер B не разрешил это заголовком:</p>
          <pre><code>Access-Control-Allow-Origin: https://site-a.ru
# или для всех:
Access-Control-Allow-Origin: *</code></pre>
        `, 
        task: "Откройте DevTools → Network, выберите любой запрос и найдите в Headers: Content-Type, Cache-Control, Access-Control-Allow-Origin. Запишите значения." 
      }
    ]
  },
  {
    id: 4,
    title: "Обработка ошибок",
    lessons: [
      { 
        id: "5-1", title: "Обработка ошибок fetch", time: "25 минут", 
        video: "https://rutube.ru/play/embed/22efdc6e1ab9c26fbf955ea8ee91ae2c", 
        content: `
          <p>Важная особенность: fetch отклоняет Promise при сетевом сбое. Если сервер вернул 404 или 500, ответ всё равно получен, поэтому нужно вручную проверить <code>response.ok</code>.</p>
          <ul>
            <li>Сетевые ошибки — обрабатываются через try/catch.</li>
            <li>HTTP-ошибки — проверяются через response.ok.</li>
            <li>finally — место для завершающих действий, например скрытия индикатора загрузки.</li>
          </ul>
          <pre><code>async function loadUser(login) {
  try {
    const response = await fetch(\`https://api.github.com/users/\${login}\`);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return await response.json();
  } catch (error) {
    console.error('Не удалось загрузить профиль:', error);
    return null;
  }
}</code></pre>
        `, 
        task: "Доработай функцию загрузки пользователя: проверь response.ok, добавь try/catch и верни null при ошибке. Проверь её с несуществующим логином." 
      },
      { 
        id: "5-2", title: "Отправка данных методом POST", time: "20 минут", 
        video: "https://rutube.ru/play/embed/22efdc6e1ab9c26fbf955ea8ee91ae2c", 
        content: `
          <p>Для отправки данных у fetch передают второй аргумент — объект настроек. В нём указывают метод, заголовки и тело запроса.</p>
          <pre><code>const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Моя первая запись',
    body: 'Текст записи',
    userId: 1
  })
});
const result = await response.json();</code></pre>
        `, 
        task: "Отправь POST-запрос на JSONPlaceholder с title, body и userId. Прочитай JSON-ответ и выведи его id." 
      }
    ]
  },
  {
    id: 5,
    title: "Компоненты интерфейса",
    lessons: [
      { 
        id: "6-1", title: "Компоненты интерфейса", time: "25 минут", 
        video: "https://rutube.ru/play/embed/dbf358ed85820d50630dc13a8c58821d", 
        content: `
          <p>Компонент — самостоятельный, переиспользуемый кусочек интерфейса со своей разметкой, стилями и логикой. Примеры: кнопка, карточка, меню, модальное окно, слайдер, вкладки и форма.</p>
          <ul>
            <li>Переиспользование — один компонент можно применять на разных страницах.</li>
            <li>Изоляция — изменение меню не должно ломать форму.</li>
            <li>Понятность — по структуре проекта ясно, где что находится.</li>
          </ul>
        `, 
        task: "Сделай карточку-компонент с заголовком, описанием и кнопкой. Используй её дважды с разными данными." 
      },
      { 
        id: "6-2", title: "Доступность и управление", time: "25 минут", 
        video: "https://rutube.ru/play/embed/dbf358ed85820d50630dc13a8c58821d", 
        content: `
          <p>Доступность — требование к интерфейсу. Для меню-бургера важны <code>aria-expanded</code>, <code>aria-controls</code> и <code>aria-label</code>.</p>
          <p>Модальное окно использует <code>role="dialog"</code>, <code>aria-modal="true"</code> и <code>aria-labelledby</code>. Его ожидаемо закрывать по Escape и клику на фон, а фокус должен попадать внутрь окна и возвращаться назад.</p>
          <p>Всё, что открывается мышью, должно быть доступно с клавиатуры через Tab и Enter.</p>
        `, 
        task: "Создай кнопку меню с aria-expanded и aria-controls. При клике открывай/закрывай меню, меняй aria-label. Проверь работу только клавишами Tab и Enter." 
      },
      { 
        id: "6-3", title: "CSS-переменные и адаптив", time: "25 минут", 
        video: "https://rutube.ru/play/embed/9416ada4282ff84382b744f08b3ea831", 
        content: `
          <p>CSS-переменные (custom properties) позволяют хранить значения в одном месте и переиспользовать их по всему проекту.</p>
          <pre><code>:root {
  --color-primary: #00d4ff;
  --color-bg: #061220;
  --radius: 12px;
}
.button {
  background: var(--color-primary);
  border-radius: var(--radius);
}</code></pre>
          <p>Адаптивность — способность сайта подстраиваться под размер экрана. Основной инструмент — <code>@media</code>:</p>
          <pre><code>/* Мобильные по умолчанию */
.card { padding: 12px; }
/* Планшеты и десктоп */
@media (min-width: 700px) {
  .card { padding: 24px; }
}</code></pre>
        `, 
        task: "Перепишите стили любой своей страницы через CSS-переменные. Добавьте media-запрос: на мобильном карточки в одну колонку, на десктопе — в две." 
      },
      { 
        id: "6-4", title: "Формы и валидация", time: "30 минут", 
        video: "https://rutube.ru/play/embed/9f972486c15b3f427aac7b896bb5408e", 
        content: `
          <p>Форма — главный способ получить данные от пользователя.</p>
          <p>Встроенная валидация — браузер сам проверяет:</p>
          <ul>
            <li><code>required</code> — поле обязательно.</li>
            <li><code>type="email"</code> — формат email.</li>
            <li><code>min</code> / <code>max</code> — диапазон чисел.</li>
            <li><code>pattern</code> — регулярное выражение.</li>
            <li><code>minlength</code> / <code>maxlength</code> — длина строки.</li>
          </ul>
          <p>JS-валидация — когда нужно больше контроля:</p>
          <pre><code>form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!email.includes('@')) {
    alert('Некорректный email');
    return;
  }
  // отправка через fetch...
});</code></pre>
        `, 
        task: "Сделайте форму регистрации: имя, email, пароль. Добавьте required, type=\"email\", minlength=\"6\". При отправке проверьте данные через JS и выведите сообщение об ошибке, если что-то не так." 
      }
    ]
  },
  {
    id: 6,
    title: "Заключение и рост",
    lessons: [
      { 
        id: "7-1", title: "Заключение: путь разработчика", time: "15 минут", 
        video: "https://rutube.ru/play/embed/e2e05468ab217d7445ae76b91cbcf499", 
        content: `
          <p>Вы прошли путь от HTML-документа до публикации сайта и работы с API. Это фундамент, на котором строится всё остальное.</p>
          <p><strong>Что вы уже умеете:</strong></p>
          <ul>
            <li>Строить структуру страницы (HTML).</li>
            <li>Добавлять поведение и логику (JavaScript).</li>
            <li>Получать данные с сервера (fetch, JSON, async/await).</li>
            <li>Обрабатывать ошибки и отправлять данные (POST).</li>
            <li>Собирать интерфейсы из компонентов и делать их доступными.</li>
            <li>Публиковать статический сайт (GitHub Pages) и поднимать локальный сервер (Apache/XAMPP).</li>
          </ul>
          <p><strong>Куда двигаться дальше:</strong></p>
          <ul>
            <li>CSS-фреймворки: Tailwind, Bootstrap.</li>
            <li>JS-фреймворки: React, Vue, Svelte.</li>
            <li>Backend: Node.js + Express, Python + Django, PHP.</li>
            <li>Базы данных: SQL (PostgreSQL, MySQL), NoSQL (MongoDB).</li>
            <li>Инструменты: Git, Webpack/Vite, тесты (Vitest, Playwright).</li>
          </ul>
        `, 
        task: "Составьте личный план на 3 месяца: какой фреймворк или backend выучить, какой проект сделать и где его опубликовать. Запишите в заметках к занятию." 
      }
    ]
  }
];

// === ТЕСТ (18 ВОПРОСОВ) ===
const quizData = [
  { q: "Какой тег содержит видимое содержимое страницы?", a: ["head", "body", "meta", "title"], correct: 1 },
  { q: "Как правильно вкладывать HTML-теги?", a: ["Закрывать в любом порядке", "Не закрывать вложенные теги", "Закрывать в обратном порядке", "Использовать только div"], correct: 2 },
  { q: "Какое ключевое слово используют для переменной, которую не планируют переназначать?", a: ["var", "let", "const", "static"], correct: 2 },
  { q: "Для чего нужен атрибут defer у script?", a: ["Удаляет скрипт", "Откладывает выполнение до построения HTML", "Запускает скрипт на сервере", "Отключает JavaScript"], correct: 1 },
  { q: "Какие три уровня входят в систему веб-разработки?", a: ["HTML, CSS, JS", "Frontend, Backend, инфраструктура", "Браузер, экран, клавиатура", "DNS, URL, JSON"], correct: 1 },
  { q: "Что делает DNS?", a: ["Шифрует страницу", "Связывает домен с IP-адресом", "Создаёт HTML", "Проверяет JavaScript"], correct: 1 },
  { q: "Что означает метод HTTP GET?", a: ["Удалить данные", "Обновить данные", "Получить данные", "Создать данные"], correct: 2 },
  { q: "В каком формате обычно передают данные API в этом курсе?", a: ["JSON", "PNG", "CSS", "MP3"], correct: 0 },
  { q: "Как fetch реагирует на HTTP 404?", a: ["Всегда отклоняет Promise", "Считает запрос успешным на уровне сети; нужно проверить response.ok", "Автоматически повторяет запрос", "Перезагружает страницу"], correct: 1 },
  { q: "Что обычно указывают в теле POST-запроса с JSON?", a: ["JSON.stringify(data)", "document.querySelector", "window.location", "console.clear"], correct: 0 },
  { q: "Что такое компонент интерфейса?", a: ["Любая картинка", "Переиспользуемая часть интерфейса со своей разметкой, стилями и логикой", "Только CSS-файл", "Серверная база данных"], correct: 1 },
  { q: "Какой атрибут сообщает состояние меню-бургера?", a: ["aria-expanded", "src", "alt", "href"], correct: 0 },
  { q: "Что делает GitHub Pages?", a: ["Хостит статические сайты бесплатно", "Запускает PHP и MySQL", "Ускоряет интернет", "Управляет доменами"], correct: 0 },
  { q: "Зачем нужен локальный сервер?", a: ["Чтобы сайт был в интернете", "Чтобы открывать файлы по http:// вместо file://", "Чтобы ускорить браузер", "Чтобы было красивее"], correct: 1 },
  { q: "Что такое CORS?", a: ["Язык программирования", "Механизм безопасности браузера для кросс-доменных запросов", "Тип базы данных", "Стиль вёрстки"], correct: 1 },
  { q: "Как объявить CSS-переменную?", a: ["--color: red;", "var(--color) = red;", "$color = red;", "color: var(--red);"], correct: 0 },
  { q: "Какой атрибут делает поле формы обязательным?", a: ["required", "mandatory", "validate", "must"], correct: 0 },
  { q: "Куда двигаться после основ веба?", a: ["Только HTML", "Фреймворки (React, Vue), backend (Node.js), БД", "Никуда, всё изучено", "Только CSS"], correct: 1 }
];

// === СОСТОЯНИЕ ===
const STORAGE = 'weblab-progress-v8';
let state = {
  readLectures: [],
  doneTasks: [],
  testScore: 0,
  testPassed: false
};

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE));
  if (saved) state = { ...state, ...saved };
} catch (e) {}

function saveState() {
  localStorage.setItem(STORAGE, JSON.stringify(state));
  updateUI();
}

// === ИНИЦИАЛИЗАЦИЯ ===
document.addEventListener('DOMContentLoaded', () => {
  renderModules();
  updateUI();
});

// === РЕНДЕР МОДУЛЕЙ ===
function renderModules() {
  const container = document.getElementById('modulesList');
  container.innerHTML = '';

  courseData.forEach((module, index) => {
    const moduleEl = document.createElement('div');
    moduleEl.className = 'module';
    
    let lessonsHTML = '';
    module.lessons.forEach(lesson => {
      const isRead = state.readLectures.includes(lesson.id);
      const isDone = state.doneTasks.includes(lesson.id);
      
      lessonsHTML += `
        <div class="lesson-item">
          <div class="lesson-title">${lesson.title} <span class="muted small" style="font-weight:400;margin-left:10px;">(${lesson.time})</span></div>
          <div class="lesson-grid">
            <div class="lesson-block">
              <h4>📖 Лекция</h4>
              <div class="lesson-content">${lesson.content}</div>
              <button class="check-btn ${isRead ? 'done' : ''}" style="margin-top:15px;" onclick="toggleLecture('${lesson.id}')">
                ${isRead ? '✓ Прочитано' : 'Отметить прочитанным'}
              </button>
            </div>
            <div class="lesson-block">
              <h4>▶ Видеоурок</h4>
              <div class="video-wrapper">
                <iframe src="${lesson.video}" allowfullscreen loading="lazy"></iframe>
              </div>
            </div>
            <div class="lesson-block" style="grid-column: 1 / -1;">
              <h4>✎ Практическое задание</h4>
              <p class="lesson-text" style="margin-bottom:16px;">${lesson.task}</p>
              <button class="check-btn ${isDone ? 'done' : ''}" onclick="toggleTask('${lesson.id}')">
                ${isDone ? '✓ Задание выполнено' : 'Отметить выполненным'}
              </button>
            </div>
          </div>
        </div>
      `;
    });

    moduleEl.innerHTML = `
      <div class="module-header" onclick="toggleModule(this)">
        <div class="module-title">
          <span class="module-num">0${index + 1}</span>
          <h3>${module.title}</h3>
        </div>
        <div class="module-progress-mini">
          Заданий: ${getModuleProgress(module)}%
        </div>
      </div>
      <div class="module-content">
        ${lessonsHTML}
      </div>
    `;
    container.appendChild(moduleEl);
  });
}

function toggleModule(header) {
  const module = header.parentElement;
  module.classList.toggle('active');
}

// === ЛОГИКА ОТМЕТОК ===
function toggleLecture(id) {
  const idx = state.readLectures.indexOf(id);
  if (idx === -1) state.readLectures.push(id);
  else state.readLectures.splice(idx, 1);
  saveState();
  renderModules(); 
}

function toggleTask(id) {
  const idx = state.doneTasks.indexOf(id);
  if (idx === -1) state.doneTasks.push(id);
  else state.doneTasks.splice(idx, 1);
  saveState();
  renderModules();
}

// === ОБНОВЛЕНИЕ ИНТЕРФЕЙСА ===
function updateUI() {
  let totalLectures = 0;
  let totalTasks = 0;
  
  courseData.forEach(m => {
    totalLectures += m.lessons.length;
    totalTasks += m.lessons.length;
  });

  const readCount = state.readLectures.length;
  const doneCount = state.doneTasks.length;

  const readPct = Math.round((readCount / totalLectures) * 100) || 0;
  const donePct = Math.round((doneCount / totalTasks) * 100) || 0;
  const totalPct = Math.round(((readCount + doneCount) / (totalLectures + totalTasks)) * 100) || 0;

  // 01. Состояние
  document.getElementById('totalPercent').innerText = totalPct;
  document.getElementById('totalProgressBar').style.width = totalPct + '%';
  document.getElementById('tasksDoneCount').innerText = doneCount;
  document.getElementById('totalTasksCount').innerText = totalTasks;

  document.getElementById('lecturesPercent').innerText = readPct;
  document.getElementById('lecturesProgressBar').style.width = readPct + '%';
  document.getElementById('lecturesDoneCount').innerText = readCount;
  document.getElementById('totalLecturesCount').innerText = totalLectures;

  // 02. Поток данных
  renderChart();

  // 04. Итоги
  document.getElementById('resTasks').innerText = `${doneCount} / ${totalTasks}`;
  document.getElementById('resLectures').innerText = `${readCount} / ${totalLectures}`;
  
  if (state.testPassed) {
    document.getElementById('resTests').innerText = "Пройден";
    document.getElementById('resBestScore').innerText = `${state.testScore} / 18`;
  } else {
    document.getElementById('resTests').innerText = "Не пройден";
    document.getElementById('resBestScore').innerText = "—";
  }
}

// === ДИАГРАММА ===
function renderChart() {
  const container = document.getElementById('chartContainer');
  container.innerHTML = '';

  courseData.forEach((module, index) => {
    let mLectures = module.lessons.length;
    let mTasks = module.lessons.length;
    
    let read = module.lessons.filter(l => state.readLectures.includes(l.id)).length;
    let done = module.lessons.filter(l => state.doneTasks.includes(l.id)).length;

    let readPct = mLectures ? (read / mLectures) * 100 : 0;
    let donePct = mTasks ? (done / mTasks) * 100 : 0;

    const group = document.createElement('div');
    group.className = 'chart-bar-group';
    group.setAttribute('data-label', `Мод. ${index + 1}`);

    const barL = document.createElement('div');
    barL.className = 'bar lectures';
    barL.style.height = `${readPct}%`;
    
    const barT = document.createElement('div');
    barT.className = 'bar tasks';
    barT.style.height = `${donePct}%`;

    group.appendChild(barL);
    group.appendChild(barT);
    container.appendChild(group);
  });
}

function getModuleProgress(module) {
  let total = module.lessons.length * 2;
  let score = 0;
  module.lessons.forEach(l => {
    if(state.readLectures.includes(l.id)) score++;
    if(state.doneTasks.includes(l.id)) score++;
  });
  return Math.round((score / total) * 100) || 0;
}

// === ТЕСТ ===
let currentQuestion = 0;
let currentScore = 0;
let answered = false;

function startTest() {
  document.getElementById('testStart').classList.add('hidden');
  document.getElementById('testQuiz').classList.remove('hidden');
  currentQuestion = 0;
  currentScore = 0;
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  const q = quizData[currentQuestion];
  
  document.getElementById('testProgress').innerText = `Вопрос ${currentQuestion + 1} из ${quizData.length}`;
  document.getElementById('testScoreView').innerText = `Правильно: ${currentScore}`;
  document.getElementById('questionText').innerText = q.q;
  
  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = '';
  
  q.a.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerText = option;
    btn.onclick = () => selectAnswer(index, btn);
    optionsContainer.appendChild(btn);
  });

  const nextBtn = document.getElementById('nextBtn');
  nextBtn.disabled = true;
  nextBtn.innerText = currentQuestion === quizData.length - 1 ? 'Завершить' : 'Далее';
}

function selectAnswer(index, btn) {
  if (answered) return;
  answered = true;
  
  const q = quizData[currentQuestion];
  const allBtns = document.querySelectorAll('.option-btn');
  
  allBtns.forEach(b => b.disabled = true);
  
  if (index === q.correct) {
    btn.classList.add('correct');
    currentScore++;
  } else {
    btn.classList.add('wrong');
    allBtns[q.correct].classList.add('correct');
  }
  
  document.getElementById('testScoreView').innerText = `Правильно: ${currentScore}`;
  document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    finishTest();
  }
}

function finishTest() {
  document.getElementById('testQuiz').classList.add('hidden');
  document.getElementById('testResultView').classList.remove('hidden');
  
  document.getElementById('finalScore').innerText = currentScore;
  
  let msg = "Стоит повторить материал.";
  if (currentScore >= 16) msg = "Отлично! Вы прекрасно усвоили материал.";
  else if (currentScore >= 12) msg = "Хороший результат! Но есть куда расти.";
  else if (currentScore >= 9) msg = "Неплохо, но рекомендуем пересмотреть лекции.";
  
  document.getElementById('resultMessage').innerText = msg;

  if (currentScore > state.testScore) {
    state.testScore = currentScore;
  }
  state.testPassed = true;
  saveState();
}

function resetTest() {
  document.getElementById('testResultView').classList.add('hidden');
  document.getElementById('testStart').classList.remove('hidden');
}