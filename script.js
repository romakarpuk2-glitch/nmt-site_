/* =================================
   Основні дані: BANK (4 теми по 10 питань)
   Правильні варіанти взято з твоїх дужок (A->0, B->1, C->2, D->3, Д->4).
   =================================*/

const BANK = {
  fonetika: [
    // Взято з твоїх питань секції "Фонетика. Графіка. Орфоепія" (перші 10)
    {id: 1, q: "Правильно виділено букви на позначення наголошених голосних у всіх словах рядка, ОКРІМ", choices:[
      "черговЕ уподОбання, піАла з піцЕрії",
      "кУрятина у фОльзі, крОїти фартУх",
      "український літОпис, добовІ вИтрати",
      "заіржАвіле свЕрдло, привезтИ рАзом"
    ], correct:0},
    {id: 2, q: "Правильно виділено букви на позначення наголошених голосних у всіх словах рядка, ОКРІМ", choices:[
      "фаховИй каталОг, багаторазОві витрАти",
      "дИвлячись у довІдник, завчасУ занестИ",
      "новІ жалюзІ, зобразИти тризУб",
      "щодобовЕ завдАння, корИсна кропивА"
    ], correct:0},
    {id: 3, q: "На перший склад падає наголос у всіх словах, ОКРІМ", choices:[
      "причіп",
      "косий",
      "жалюзі",
      "випадок"
    ], correct:2},
    {id: 4, q: "На перший склад падає наголос у слові", choices:[
      "віршовий",
      "підлітковий",
      "корисний",
      "фаховий"
    ], correct:1},
    {id: 5, q: "На другий склад падає наголос у слові", choices:[
      "начинка",
      "позначка",
      "травестія",
      "рівнина"
    ], correct:3},
    {id: 6, q: "На другий склад падає наголос у слові", choices:[
      "позначка",
      "центнер",
      "довідник",
      "каталог"
    ], correct:2},
    {id: 7, q: "На третій склад падає наголос у слові", choices:[
      "кропива",
      "периметр",
      "підошва",
      "однаковий"
    ], correct:0},
    {id: 8, q: "Правильно підкреслено літеру на позначення наголошеного звука в слові", choices:[
      "олень",
      "колесо",
      "читання",
      "випадок"
    ], correct:1},
    {id: 9, q: "Перший склад наголошений у слові", choices:[
      "розвал",
      "тонкий",
      "разом",
      "люблю"
    ], correct:2},
    {id:10, q: "НЕПРАВИЛЬНО підкреслено букви на позначення наголошених голосних у всіх словах (цифри в реченні)", choices:[
      "1 ,4, 7",
      "3 ,5, 6",
      "1, 2, 8",
      "3, 4, 8"
    ], correct:2}
  ],

  spivvidnoshennya: [
    // "Співвідношення звуків і букв" — 10 питань (взяті з тексту)
    {id:11, q: "Однаковий звук позначають букви, виділені в кожному слові рядка", choices:[
      "бігти, поріг, злегка",
      "повість, сяйво, свічка",
      "лічба, почасти, чітко",
      "кістці, тім’я, житній"
    ], correct:1},
    {id:12, q: "Однаковий звук позначають букви, виділені в кожному слові рядка", choices:[
      "здається, молотьба, батько",
      "рюкзак, аґрус, ґрунтознавець",
      "контрастний, шістдесят, четвер",
      "подружка, дужечка, джгутовий"
    ], correct:1},
    {id:13, q: "Звук [д] треба вимовляти на місці пропуску в усіх словах рядка", choices:[
      "ві..бити, проїз..ний",
      "фу..бол, зорепа..",
      "б..жола, з..авна",
      "по..якував, ..ружба"
    ], correct:1},
    {id:14, q: "Однаковий звук позначають букви, виділені в окремих словах речення", choices:[
      "Як діждемо літа, то нажнемо багато жита.",
      "Хліб і рушник – одвічні людські символи.",
      "Слова пристають до нього як горох до стіни.",
      "Не кожний день – Великдень, а хліб – не паска."
    ], correct:0},
    {id:15, q: "Однаковий звук позначають букви, виділені в окремих словах речення", choices:[
      "край, вокзал, закріплення",
      "зіщулитись, просьба, зябра",
      "усмішці, смієшся, посмішка",
      "несеться, тюльпан, тьмяно"
    ], correct:1},
    {id:16, q: "Чергування голосних відбувається в усіх наведених випадках, ОКРІМ", choices:[
      "лід - л..ду",
      "слово - сл..вце",
      "пір’я - п..ро",
      "мішок - м..шечок"
    ], correct:3},
    {id:17, q: "Підкреслена літера позначає той самий звук в усіх словах рядка", choices:[
      "шум, дивишся, сидиш",
      "кіт, тримати, агентство",
      "мороз, просьба, зілля",
      "сяйво, вісті, засіяний",
      "вужчий, джміль, журнал"
    ], correct:3},
    {id:18, q: "Підкреслена літера позначає той самий звук в усіх словах рядка (варіант з Д)", choices:[
      "шум, дивишся, сидиш",
      "кіт, тримати, агентство",
      "мороз, просьба, зілля",
      "сяйво, вісті, засіяний",
      "вужчий, джміль, журнал"
    ], correct:4},
    {id:19, q: "Звук [д] є в кожному слові рядка", choices:[
      "кладка, футболіст, город",
      "ведмідь, десять, джерело",
      "баскетбол, душа, дзвінок",
      "податок, дятел, звідти",
      "дитина, боротьба, день"
    ], correct:0},
    {id:20, q: "Підкреслені літери позначають однаковий звук у кожному слові рядка", choices:[
      "просьба, Острог, вести",
      "боротьба, мабуть, юність",
      "відсоток, футбол, Ятрань",
      "сокіл, якби, колотнеча",
      "човник, Чигирин, заручини"
    ], correct:4}
  ],

  orfografia: [
    // "Орфографія" — перші 10 запитань з секції
    {id:21, q: "НЕМАЄ орфографічних помилок у варіанті", choices:[
      "Щоб почуватися щастливими, не потрібно шукати перо жарптиці: ви маєте лише дотримуватися кількох простих порад, перетворивши їх на щоденні ритуали.",
      "Починаймо кожен ранок із подяки за все, що маємо, атже так ми вчимося цінувати дорогоціні миті, відчуваємо любов та турботу рідних, помічаємо щедрість світу.",
      "Щодня знаходьмо джерело радості, щоб наповнитися силою, накопичити позитивну енергію для нових справ, подолання тимчасових труднощів і підкорення вершин.",
      "Поважаймо не лише власний вибір, а й погляди та периконання інших людей, щохвилинно пам’ятаючи, що кожен із нас має не заперечне право бути собою."
    ], correct:2},
    {id:22, q: "Букву и треба писати на місці пропуску в усіх словах рядка", choices:[
      "тр..вожний, абр..кос, м..тушливий",
      "мер..діан, теор..тичний, др..жати",
      "см..ренний, хр..стиянин, м..телик",
      "х..мерний, завм..рання, д..ригент"
    ], correct:3},
    {id:23, q: "Букву и треба писати на місці пропуску в усіх словах рядка", choices:[
      "височ..на, відгр..міти, вогн..ще",
      "власн.ця, кош..чок, пост..лити",
      "заб..рати, ч..рговий, тр..вожний",
      "печ..во, шел..стіння, др..жати"
    ], correct:0},
    {id:24, q: "Літеру е на місці пропуску треба писати в усіх словах рядка", choices:[
      "стеж..чка, в..рховий, тр..мтіти",
      "зл..тіти, кр..вавий, з..мляний",
      "ос...редок, кр..латий, пл..кати",
      "мар..во, бл..щати, підн..бесний",
      "мереж..во, п..кти, побіл..ний"
    ], correct:0},
    {id:25, q: "Букву е на місці пропуску треба писати в усіх словах рядка", choices:[
      "ск..листий, бр..ніти, кач..чка",
      "в..рховний, кор..дор, р..берце",
      "вибор..ць, зб..рігається, ц..тата",
      "кл..котіти, прич..пити, р..шітце",
      "кош..чок, р..місник, розробл..ний"
    ], correct:3},
    {id:26, q: "Літеру е треба писати на місці обох пропусків у рядку", choices:[
      "в..сняне мар..во",
      "вир..нає сон..чко",
      "в..личезний п..ріг",
      "кр..шталеве дж..рело"
    ], correct:0},
    {id:27, q: "Позначте рядок, у якому в усіх словах потрібно писати літеру и:", choices:[
      "бад..лина, благоч..стивий, кр..хкий, ж..виця",
      "вар..во, меж..річчя, вич..пурений, кр..шталь",
      "п’ят..річка, заруч..ни, нев..димка, обітн..ця",
      "зач..нати, виконав..ця, знів..чити, вел..чина",
      "нож..чок, печ..во, викор..нити, оз..ратися"
    ], correct:2},
    {id:28, q: "Літеру и треба писати на місці пропуску в усіх словах рядка", choices:[
      "вар..во, вул..чка, вовч..ня, схов..ще",
      "кот..чок, печ..во, виховат..ль, вогн..ще",
      "водич..нька, добр..во, страхов..сько, пал..во",
      "русалч..н, кринич..нька, парканч..к, згар..ще",
      "плет..во, порадн..ця, посміхов..сько, доньч..н"
    ], correct:4},
    {id:29, q: "Правильно написано всі слова в рядку", choices:[
      "левада, кишеня, мережево",
      "серпанок, побачиння, палиця",
      "морозиво, марево, метушня",
      "криниця, мерихтіння, шелест"
    ], correct:2},
    {id:30, q: "Літеру и на місці пропуску треба писати в усіх словах рядка", choices:[
      "ц..стерна, д..намо, х..рург",
      "Амер..ка, мерс.., соц..ологія",
      "с..лует, д..плом, Шексп..р",
      "бр..гада, реж..м, арх..в",
      "реч..татив, такс..ст, Лейпц..г"
    ], correct:4}
  ],

  prefiksy: [
    // "Правопис префіксів" — 10 питань
    {id:31, q: "Префікс з- треба писати на місці пропуску в усіх словах рядка", choices:[
      "..сохнути, ..чавити, ..жувати",
      "..жати, ..тихати, ..давлювати",
      "..садити, ..бавити, ..причинити",
      "..чинити, ..кликнути, ..гадати"
    ], correct:0},
    {id:32, q: "Префікс с- треба писати в усіх словах рядка", choices:[
      "..товщення, ..жалитися, ..поєний",
      "..качати, ..формувати, ..поконвіків",
      "..підлоба, ..чеплений, ..касування",
      "..ціджений, ..худнути, ..тягнення"
    ], correct:1},
    {id:33, q: "Префікс с- треба писати на місці пропуску в усіх словах рядка, ОКРІМ", choices:[
      "..простити, ..переду, ..хрещений",
      "..трушувати, ..чорнілий, ..правді",
      "..хотіти, ..фокусований, ..піднизу",
      "..турбовано, ..піткати, ..кріплений"
    ], correct:1},
    {id:34, q: "Правильно написано всі слова в рядку", choices:[
      "скасований, розтривожений, безтурботний, припинений",
      "схвалення, безапеляційний, розмовний, преморожений",
      "безконтактний, призвісько, розрекламований, списаний",
      "пресмачний, сфотографований, безмірний, росщеплений",
      "беспорадний, розпушений, прекумедний, сформований"
    ], correct:0},
    {id:35, q: "НЕМАЄ орфографічних помилок у варіанті", choices:[
      "Ніколи не купайтесь у не знайомій водоймі, не переконавшись спочатку, що там цілком беспечно.",
      "Якщо погано плаваєте, то не купайтеся наодинці й не заходьте у воду надто глибоко.",
      "Не пірнайте, якщо ще невправні в цьому, бо наражаїтеся на ризик ударитися об дно.",
      "Якщо зтомилися, переверніться на спину: так зможете вітпочити, просто полежавши на поверхні води."
    ], correct:1},
    {id:36, q: "Букву и на місці пропуску треба писати в усіх словах рядка (префікс 'пр...')", choices:[
      "пр…буток, пр….варений, пр…своєння",
      "пр…бічник, пр…славний, пр…леглий",
      "пр….хований, пр…звисько, пр...гріти",
      "пр…велебний, пр…бій, пр….вабливий"
    ], correct:0},
    {id:37, q: "Правильно написано всі слова в рядку (префікси)", choices:[
      "спитати, росхвалений, прибічник, беззбройний",
      "скаламутити, безквитковий, розжувати, приточений",
      "призвище, зціпити, безхарактерний, розквіт",
      "розказати, бесхатько, зцементувати, примазатись",
      "зчавлений, розпилення, препізнитися, безкрай"
    ], correct:1},
    {id:38, q: "Літеру с треба писати на місці пропуску в усіх словах рядка", choices:[
      "..каламутити, ..тесаний, ..ціплені",
      "..пекти, ..фальсифіковані, ..шивати",
      "..калічений, ..хрещений, ..сушений",
      "..пасувати, ..формований, ..трясти",
      "..хотіти, ..турбований, ..читування"
    ], correct:3},
    {id:39, q: "Префікс з- треба писати в усіх словах рядка", choices:[
      "..ціпити, ..палити, ..чинити",
      "..хопити, ..цідити, ..чистити",
      "..сувати, ..пиляти, ..чесати",
      "..садити, ..чепити, ..варити"
    ], correct:3},
    {id:40, q: "Правильно написано всі слова в рядку (перевірка префіксів)", choices:[
      "розрівняти, скалічений, безцільний, сповідати, прізвище",
      "зжувати, безцензурний, пригірський, сцілення, зсунути",
      "предобрий, стискач, беспечний, сформувати, роз’їхалися",
      "схований, схибити, роскроїти, беззаконня, примружити",
      "безсторонній, розмноження, схопити, премара, безлад"
    ], correct:0}
  ]
};

/* ----------------------------
   Відео для тем (YouTube embed)
   Твi лінки: Op8tdPDf7CQ, X0tD2EjYDmE, NxzglRY18h0, uuZkkDUoFIs
   Прив'язав в такій послідовності:
   fonetika -> Op8td..., spivvidnoshennya -> X0tD2..., orfografia -> Nxzgl..., prefiksy -> uuZk...
   Якщо хочеш іншу відповідність — скажи.
-----------------------------*/
const TOPIC_VIDEOS = {
  fonetika: "https://www.youtube.com/embed/Op8tdPDf7CQ",
  spivvidnoshennya: "https://www.youtube.com/embed/X0tD2EjYDmE",
  orfografia: "https://www.youtube.com/embed/NxzglRY18h0",
  prefiksy: "https://www.youtube.com/embed/uuZkkDUoFIs"
};

/* -------------------------
   З DEMO складаємо 30 питань (по циклу через теми)
----------------------------*/
const DEMO = [];
(function buildDemo(){
  const topics = ['fonetika','spivvidnoshennya','orfografia','prefiksy'];
  let idx = 1;
  let i = 0;
  while (DEMO.length < 30){
    const t = topics[i % topics.length];
    const arr = BANK[t];
    // беремо питання по черзі з кожної теми
    const q = arr[ Math.floor(DEMO.length / topics.length) % arr.length ];
    // копія з унікальним id
    DEMO.push({
      id: idx,
      q: q.q,
      choices: q.choices.slice(),
      correct: q.correct
    });
    idx++; i++;
  }
})();

/* -------------------------
   LocalStorage: збереження/отримання
----------------------------*/
function saveResult(record){
  const key = 'nmt_results';
  const arr = JSON.parse(localStorage.getItem(key) || '[]');
  arr.push(record);
  localStorage.setItem(key, JSON.stringify(arr));
}
function getResults(){ return JSON.parse(localStorage.getItem('nmt_results') || '[]'); }
function clearResults(){ localStorage.removeItem('nmt_results'); }

/* -------------------------
   Рендер тесту по темі (tests.html)
----------------------------*/
function renderTopicTest(topic){
  const area = document.getElementById('topicArea');
  const videoDiv = document.getElementById('topicVideo');
  if (!area) return;
  const bank = BANK[topic] || [];
  area.innerHTML = '';

  // відео
  if (TOPIC_VIDEOS[topic]){
    videoDiv.innerHTML = `<iframe width="800" height="450" src="${TOPIC_VIDEOS[topic]}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    videoDiv.classList.remove('hidden');
  } else {
    videoDiv.innerHTML = '';
    videoDiv.classList.add('hidden');
  }

  const title = document.createElement('h3');
  const titles = {
    fonetika: 'Фонетика. Графіка. Орфоепія',
    spivvidnoshennya: 'Співвідношення звуків і букв',
    orfografia: 'Орфографія',
    prefiksy: 'Правопис префіксів'
  };
  title.textContent = titles[topic] || topic;
  area.appendChild(title);

  const form = document.createElement('form');
  form.className = 'quiz-card';
  bank.forEach((it, i)=>{
    const div = document.createElement('div');
    div.className = 'q';
    div.innerHTML = `<p><strong>${i+1}.</strong> ${it.q}</p>`;
    it.choices.forEach((c,ci)=>{
      const id = `t_${topic}_${it.id}_${ci}`;
      div.innerHTML += `<label><input type="radio" name="q_${it.id}" value="${ci}" id="${id}"> ${String.fromCharCode(65+ci)}. ${c}</label>`;
    });
    form.appendChild(div);
  });

  const submit = document.createElement('button');
  submit.type = 'button';
  submit.className = 'btn';
  submit.textContent = 'Завершити тему';
  submit.addEventListener('click', ()=>{
    let correct = 0;
    bank.forEach(it=>{
      const el = form.querySelector(`input[name="q_${it.id}"]:checked`);
      if (el && parseInt(el.value) === it.correct) correct++;
    });
    const percent = Math.round((correct / bank.length) * 100);
    const rec = {type:'topic', test: topic, correct, total: bank.length, percent, time: Date.now()};
    saveResult(rec);
    area.innerHTML = `<div class="result"><strong>Результат:</strong> ${correct} / ${bank.length} правильних (${percent}%)</div>`;
    videoDiv.scrollIntoView({behavior:'smooth'});
  });

  form.appendChild(submit);
  area.appendChild(form);
  area.classList.remove('hidden');
}

/* -------------------------
   DEMO логіка (demo.html)
----------------------------*/
let demoTimerId = null;
let demoRemaining = 60 * 60; // 60 хв у секундах

function initDemo(){
  const form = document.getElementById('demoForm');
  if (!form) return;
  form.innerHTML = '';
  DEMO.forEach((it)=>{
    const div = document.createElement('div');
    div.className = 'q';
    div.innerHTML = `<p><strong>${it.id}.</strong> ${it.q}</p>`;
    it.choices.forEach((c,ci)=>{
      const id = `d_q${it.id}_${ci}`;
      div.innerHTML += `<label><input type="radio" name="d_q${it.id}" value="${ci}" id="${id}"> ${String.fromCharCode(65+ci)}. ${c}</label>`;
    });
    form.appendChild(div);
  });

  const timerEl = document.getElementById('timer');
  demoRemaining = 60 * 60; // 3600 секунд
  if (demoTimerId) clearInterval(demoTimerId);
  demoTimerId = setInterval(()=>{
    if (demoRemaining <= 0){
      clearInterval(demoTimerId);
      submitDemo();
      return;
    }
    const m = Math.floor(demoRemaining / 60);
    const s = demoRemaining % 60;
    if (timerEl) timerEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    demoRemaining--;
  }, 1000);

  document.getElementById('submitDemo').onclick = submitDemo;
  document.getElementById('resetDemo').onclick = ()=>{
    if (confirm('Почати демо заново? Всі вибрані відповіді скинуться.')){
      if (demoTimerId) clearInterval(demoTimerId);
      initDemo();
      document.getElementById('demoResult').classList.add('hidden');
    }
  };
}

function submitDemo(){
  const form = document.getElementById('demoForm');
  if (!form) return;
  let correct = 0;
  DEMO.forEach(it=>{
    const el = form.querySelector(`input[name="d_q${it.id}"]:checked`);
    if (el && parseInt(el.value) === it.correct) correct++;
  });
  const percent = Math.round((correct / DEMO.length) * 100);
  const rec = {type:'demo', test:'demo30', correct, total: DEMO.length, percent, time: Date.now()};
  saveResult(rec);
  if (demoTimerId) clearInterval(demoTimerId);
  const area = document.getElementById('demoResult');
  area.classList.remove('hidden');
  area.innerHTML = `<div class="result"><strong>Результат демо:</strong> ${correct} / ${DEMO.length} правильних (${percent}%).</div>
    <div class="meta">(Збережено в історії.)</div>
    <div style="margin-top:8px"><a class="back" href="stats.html">Переглянути статистику →</a></div>`;
  area.scrollIntoView({behavior:'smooth'});
}

/* -------------------------
   Статистика (stats.html)
----------------------------*/
function renderStats(){
  const area = document.getElementById('statsArea');
  if (!area) return;
  const arr = getResults();
  area.innerHTML = '<h3>Історія спроб</h3>';
  if (!arr.length){
    area.innerHTML += '<p>Поки що немає збережених результатів.</p>';
    return;
  }
  const ul = document.createElement('ul'); ul.style.paddingLeft = '18px';
  arr.forEach((r,i)=>{
    const d = new Date(r.time);
    const li = document.createElement('li');
    const label = (r.type === 'demo' ? 'Демо' : 'Тема');
    li.innerHTML = `<strong>${i+1}.</strong> [${d.toLocaleString()}] ${label} — ${r.correct}/${r.total} (${r.percent}%)`;
    ul.appendChild(li);
  });
  area.appendChild(ul);
  const avg = Math.round(arr.reduce((s,x)=>s + x.percent,0)/arr.length);
  area.innerHTML += `<p class="meta">Середній відсоток: <strong>${avg}%</strong></p>`;

  const btnClear = document.createElement('button');
  btnClear.className = 'btn ghost';
  btnClear.textContent = 'Очистити історію';
  btnClear.addEventListener('click', ()=>{
    if (confirm('Впевнений? Історія буде видалена.')){
      clearResults();
      renderStats();
      const canvas = document.getElementById('historyChart');
      if (canvas) canvas.classList.add('hidden');
    }
  });
  area.appendChild(btnClear);

  // графік
  const canvas = document.getElementById('historyChart');
  if (canvas && arr.length){
    canvas.classList.remove('hidden');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const pad = 20;
    const w = canvas.width - pad*2;
    const h = canvas.height - pad*2;
    const n = arr.length;
    const xs = arr.map((_,i)=> pad + (n === 1 ? w/2 : (i/(n-1)) * w));
    const ys = arr.map(r=> pad + h - (r.percent/100) * h);
    ctx.beginPath(); ctx.moveTo(pad, pad); ctx.lineTo(pad, pad+h); ctx.lineTo(pad+w, pad+h); ctx.strokeStyle = '#c7e3ff'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xs[0], ys[0]);
    for (let i=1;i<xs.length;i++){ ctx.lineTo(xs[i], ys[i]); }
    ctx.strokeStyle = '#0b66d1'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#0b66d1';
    xs.forEach((x,i)=>{ ctx.beginPath(); ctx.arc(x, ys[i], 4, 0, Math.PI*2); ctx.fill(); });
    ctx.fillStyle = '#334455'; ctx.font = '12px sans-serif';
    ctx.fillText('Історія %', pad, pad-4);
  }
}

/* -------------------------
   Експорт функцій у глобальний scope
----------------------------*/
window.renderTopicTest = renderTopicTest;
window.initDemo = initDemo;
window.renderStats = renderStats;


