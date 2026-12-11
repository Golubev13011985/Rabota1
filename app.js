// ==============================================================================
// 1. ДАННЫЕ УРОКА (КОНФИГУРАЦИЯ)
// ==============================================================================
const lessonData = {
    title: "Фундаменты под металлорежущие станки",
    discipline: "Монтаж промышленного оборудования. Металлорежущие станки",
    description: "Интерактивный демонстрационный урок по изучению типов, конструктивных требований и технологии монтажа фундаментов под металлорежущее оборудование.",
    duration: "20 минут",
    audience: "Студенты 3 курса колледжа",
    
    blocks: [
        // БЛОК 0: ВСТУПЛЕНИЕ
        {
            type: "intro",
            title: "Введение в тему",
            content: `
                <p>Здравствуйте! Данный интерактивный урок посвящен одной из важнейших тем в области монтажа промышленного оборудования — <span class="term">фундаментам под металлорежущие станки</span>.</p>
                <h3>Цели урока:</h3>
                <ul>
                    <li>Изучить назначение и классификацию фундаментов под станки.</li>
                    <li>Понять конструктивные требования и применяемые материалы.</li>
                    <li>Освоить базовую технологию монтажа станков на фундаментах.</li>
                </ul>
                <h3>Задачи:</h3>
                <p>В ходе урока теоретический материал будет чередоваться с практическими заданиями. Вам предстоит отвечать на вопросы, сопоставлять элементы, заполнять пропуски и выстраивать технологические последовательности. Все результаты сохраняются автоматически.</p>
                <p><strong>Продолжительность:</strong> ~20 минут.<br><strong>Уровень:</strong> Средний.</p>
            `
        },
        // БЛОК 1: ТЕОРИЯ 1
        {
            type: "theory",
            title: "Теория 1. Назначение и классификация фундаментов",
            content: `
                <p>Любой металлорежущий станок (токарный, фрезерный, шлифовальный, координатно-расточный) в процессе работы подвергается воздействию статических и динамических нагрузок. Вес самого станка, вес обрабатываемой детали, силы резания, вибрации от вращения шпинделя и движения суппорта — всё это передается на основание.</p>
                
                <h3>Назначение фундамента</h3>
                <p><span class="term">Фундамент под станок</span> — это специально возведенная несущая конструкция, предназначенная для:</p>
                <ul>
                    <li><strong>Равномерного распределения нагрузки</strong> от массы станка на грунт или перекрытие цеха.</li>
                    <li><strong>Обеспечения геометрической точности</strong> и жесткости установки. Любая просадка фундамента приведет к нарушению соосности валов, искажению геометрии направляющих станины и, как следствие, к браку при обработке деталей.</li>
                    <li><strong>Гашения вибраций</strong>. Динамические нагрузки от работы механизмов станка могут передаваться на строительные конструкции здания и на соседнее прецизионное оборудование. Фундамент выступает виброизолятором.</li>
                </ul>

                <h3>Классификация фундаментов</h3>
                <p>По конструктивному исполнению фундаменты делятся на несколько основных типов:</p>
                <ol>
                    <li><span class="term">Монолитные фундаменты</span> — представляют собой единый массив из железобетона. Применяются для тяжелых, крупных станков (например, продольно-фрезерных или карусельных), а также для оборудования, работающего с ударными нагрузками (ковочные машины, прессы). Обладают максимальной жесткостью и массой.</li>
                    <li><span class="term">Сборные фундаменты</span> — собираются из готовых заводских железобетонных блоков или плит. Используются для станков средней массы, когда требуется ускорить процесс монтажа. Менее жесткие, чем монолитные, так как имеют стыки.</li>
                    <li><span class="term">Фундаменты на виброизоляторах</span> — массивный блок устанавливается на специальные упругие элементы (стальные пружины, резинометаллические опоры, пневматические баллоны). Обязательны для прецизионных станков (координатно-расточных, резьбошлифовальных), которые чувствительны к внешним вибрациям от цеха, или для кузнечного оборудования, чтобы не передавать удары на здание.</li>
                    <li><span class="term">Бесподвальные (напольные) фундаменты</span> — устраиваются непосредственно на полу цеха в виде утолщенной плиты. Подходят для легких и средних станков общего назначения (токарно-винторезные, вертикально-сверлильные).</li>
                </ol>

                <h3>Практический пример</h3>
                <p>При монтаже тяжелого продольно-строгального станка массой более 40 тонн используется глубокий монолитный фундамент с анкерными колодцами. Если же монтируется легкий настольный сверлильный станок, достаточно ровной бетонной стяжки пола цеха.</p>

                <h3>Промежуточный вывод</h3>
                <p>Выбор типа фундамента напрямую зависит от массы станка, характера его работы (наличие вибраций, ударов) и требований к точности обработки. Неправильный выбор фундамента неизбежно ведет к потере точности оборудования и преждевременному износу его узлов.</p>
            `
        },
        // БЛОК 2: ПРАКТИКА 1
        {
            type: "practice",
            title: "Практика 1. Проверка знаний по классификации",
            tasks: [
                {
                    id: "p1_t1",
                    type: "single-choice",
                    question: "Какой тип фундамента наиболее подходит для прецизионного координатно-расточного станка, установленного в цеху с работающими прессами?",
                    options: [
                        "Сборный фундамент из ЖБИ-блоков",
                        "Фундамент на виброизоляторах",
                        "Бесподвальный напольный фундамент",
                        "Ленточный фундамент"
                    ],
                    correctIndex: 1,
                    explanationCorrect: "Верно! Прецизионные станки требуют защиты от внешних вибраций. Фундамент на виброизоляторах (пружинах или резинометаллических опорах) гасит колебания, передающиеся через грунт от соседнего оборудования.",
                    explanationIncorrect: "Неверно. Прецизионные станки крайне чувствительны к вибрациям. Сборные и бесподвальные фундаменты не обеспечат нужной виброизоляции. Правильный ответ — фундамент на виброизоляторах."
                },
                {
                    id: "p1_t2",
                    type: "matching",
                    question: "Сопоставьте тип фундамента с его основным назначением. Перетащите элементы из левой колонки к соответствующим описаниям в правой.",
                    items: [
                        { id: "m1", text: "Монолитный" },
                        { id: "m2", text: "Сборный" },
                        { id: "m3", text: "На виброизоляторах" }
                    ],
                    targets: [
                        { id: "t1", text: "Максимальная жесткость для тяжелых станков с ударными нагрузками", correctItemId: "m1" },
                        { id: "t2", text: "Быстрый монтаж для станков средней массы из готовых элементов", correctItemId: "m2" },
                        { id: "t3", text: "Защита высокоточного оборудования от внешних колебаний цеха", correctItemId: "m3" }
                    ],
                    explanationCorrect: "Отлично! Вы верно сопоставили типы фундаментов с их назначением.",
                    explanationIncorrect: "Есть ошибки в сопоставлении. Монолитный — для тяжелых станков (максимальная жесткость). Сборный — быстрый монтаж из готовых элементов. На виброизоляторах — защита от колебаний."
                }
            ]
        },
        // БЛОК 3: ТЕОРИЯ 2
        {
            type: "theory",
            title: "Теория 2. Конструктивные требования и материалы",
            content: `
                <p>Проектирование и возведение фундамента под металлорежущий станок регламентируется строительными нормами (СП, СНиП) и паспортом самого станка, в котором завод-изготовитель указывает требования к основанию.</p>

                <h3>Основные конструктивные требования</h3>
                <ul>
                    <li><strong>Масса фундамента.</strong> Для станков, работающих с динамическими нагрузками, масса фундамента должна превышать массу станка в 1.5 – 3 раза (а для кузнечно-прессового оборудования — до 5-10 раз). Это обеспечивает инерционность и устойчивость системы.</li>
                    <li><strong>Размеры в плане.</strong> Подошва фундамента должна выходить за габариты опорной поверхности станка на 150–250 мм с каждой стороны. Это необходимо для равномерного распределения давления на грунт.</li>
                    <li><strong>Глубина заложения.</strong> Зависит от глубины промерзания грунта (для наружных установок) и расположения грунтовых вод. В цехах фундаменты обычно заглубляют ниже уровня пола на 0.5 – 1.5 м, но они не должны опираться на насыпной, неуплотненный грунт.</li>
                    <li><strong>Анкерные устройства.</strong> Для крепления станины станка к фундаменту предусматриваются анкерные болты. Они могут быть заложены в бетон при заливке (глухая заделка) или установлены в специальные анкерные колодцы после твердения бетона (съемные анкеры). Колодцы предпочтительнее, так как позволяют точно подогнать положение болтов под отверстия в станине.</li>
                    <li><strong>Изоляция.</strong> Фундамент должен быть защищен от воздействия СОЖ (смазочно-охлаждающих жидкостей) и масел, которые могут разрушать бетон. Для этого применяют гидроизоляционные покрытия.</li>
                </ul>

                <h3>Материалы для фундаментов</h3>
                <p>Основным материалом является <span class="term">тяжелый бетон</span> классов от В15 до В25 (в зависимости от нагрузок). Для армирования используют стальную арматуру периодического профиля (классы А400, А500). Армирование предотвращает появление трещин при неравномерной осадке или температурных деформациях.</p>
                <p>Для виброизолирующих прокладок применяются:</p>
                <ul>
                    <li>Резина (маслостойкая).</li>
                    <li>Пробковые плиты.</li>
                    <li>Стальные пружины (для низкочастотных вибраций).</li>
                    <li>Войлок (для легких станков).</li>
                </ul>

                <h3>Практический пример</h3>
                <p>При установке токарно-карусельного станка модели 1516 (масса около 12 тонн) фундамент выполняется из бетона класса В20. Масса фундамента составляет около 20 тонн. Анкерные болты диаметром 36 мм размещаются в колодцах глубиной 600 мм, которые после выверки станка заливаются цементно-песчаным раствором.</p>

                <h3>Промежуточный вывод</h3>
                <p>Конструкция фундамента строго индивидуальна для каждого типа станка. Главные параметры — масса, габариты, способ крепления (анкеровки) и защита от агрессивных сред. Нарушение этих требований приводит к деформации станины и потере точности станка.</p>
            `
        },
        // БЛОК 4: ПРАКТИКА 2
        {
            type: "practice",
            title: "Практика 2. Конструктивные параметры",
            tasks: [
                {
                    id: "p2_t1",
                    type: "fill-blanks",
                    question: "Заполните пропуски в тексте, введя правильные слова в поля ввода. Используйте термины из предыдущей теории.",
                    textTemplate: "Для крепления станины станка к фундаменту используются {blank_1} болты. Чтобы иметь возможность точной подгонки положения болтов под отверстия в станине, их устанавливают в специальные анкерные {blank_2}. Минимальный выступ подошвы фундамента за габариты станка должен составлять {blank_3} мм.",
                    blanks: [
                        { id: "blank_1", acceptedAnswers: ["анкерные", "анкерный", "анкер"], placeholder: "тип болтов..." },
                        { id: "blank_2", acceptedAnswers: ["колодцы", "колодец"], placeholder: "элемент фундамента..." },
                        { id: "blank_3", acceptedAnswers: ["150", "150-250", "200", "250"], placeholder: "число..." }
                    ],
                    explanationCorrect: "Верно! Используются анкерные болты, которые часто размещают в анкерных колодцах для удобства юстировки. Выступ подошвы — 150-250 мм.",
                    explanationIncorrect: "Допущены ошибки. Правильные ответы: 1) анкерные (болты); 2) колодцы; 3) 150 (или 150-250)."
                }
            ]
        },
        // БЛОК 5: ТЕОРИЯ 3
        {
            type: "theory",
            title: "Теория 3. Технология монтажа станков на фундаментах",
            content: `
                <p>Монтаж металлорежущего станка на фундамент — это сложный технологический процесс, требующий высокой квалификации слесарей-ремонтников и монтажников. Он состоит из нескольких последовательных этапов.</p>

                <h3>Этапы монтажа</h3>
                <ol>
                    <li><strong>Подготовка фундамента.</strong> Поверхность фундамента очищается от грязи, масла и наплывов бетона. Проверяется соответствие размеров чертежам. Если поверхность неровная, выполняется ее подготовка (например, фрезерование или нанесение выравнивающего слоя).</li>
                    <li><strong>Установка временных опор (клиньев, домкратов, башмаков).</strong> Станок не ставится сразу на голый бетон. Сначала на фундамент укладываются пакеты металлических клиньев или регулируемые опоры. Именно на них временно опирается станина.</li>
                    <li><strong>Установка станка на фундамент.</strong> С помощью грузоподъемных механизмов (мостовых кранов, талей) станок опускается на подготовленные опоры. Строповка осуществляется строго за штатные проушины или места, указанные в паспорте станка, чтобы не деформировать станину.</li>
                    <li><strong>Выверка (нивелировка) станка.</strong> Это самый ответственный этап. С помощью прецизионных уровней (рамных, оптических, электронных) проверяется горизонтальность и прямолинейность направляющих станины. Путем подбивки клиньев или регулировки винтовых опор добиваются идеального положения станка согласно допускам завода-изготовителя. Допуски могут составлять сотые доли миллиметра на метр длины.</li>
                    <li><strong>Затяжка анкерных болтов.</strong> После успешной выверки анкерные болты продеваются через отверстия в станине и колодцы фундамента. Колодцы заливаются безусадочным цементным раствором. После набора прочности раствора (обычно 3-7 дней) гайки затягиваются с заданным моментом.</li>
                    <li><strong>Контрольная проверка.</strong> После окончательной затяжки анкеров выверка может сбиться. Поэтому проводится повторная проверка геометрии. При необходимости процесс корректируется.</li>
                </ol>

                <h3>Особенности монтажа</h3>
                <p>При затяжке анкерных болтов нельзя прикладывать чрезмерное усилие, так как это вызовет изгиб станины (эффект «банана»). Затяжку ведут крест-накрест, постепенно увеличивая момент. Для прецизионных станков выверку проводят в ночное время, когда в цеху минимальны температурные перепады и вибрации от другого оборудования.</p>

                <h3>Промежуточный вывод</h3>
                <p>Монтаж станка — это не просто его установка на место, а точная инженерная операция. Качество выверки напрямую определяет точность обработки деталей на этом станке в течение всего срока его службы.</p>
            `
        },
        // БЛОК 6: ИТОГОВАЯ ПРАКТИКА
        {
            type: "practice",
            title: "Итоговая практика. Комплексное задание",
            tasks: [
                {
                    id: "p3_t1",
                    type: "ordering",
                    question: "Расставьте этапы монтажа станка на фундаменте в правильной технологической последовательности. Перетаскивайте элементы вверх и вниз, чтобы изменить их порядок.",
                    items: [
                        { id: "o1", text: "Контрольная проверка геометрии после затяжки" },
                        { id: "o2", text: "Подготовка поверхности фундамента" },
                        { id: "o3", text: "Выверка (нивелировка) станины по уровню" },
                        { id: "o4", text: "Установка временных опор (клиньев)" },
                        { id: "o5", text: "Опускание станка на фундамент" },
                        { id: "o6", text: "Заливка анкерных колодцев и затяжка болтов" }
                    ],
                    correctOrder: ["o2", "o4", "o5", "o3", "o6", "o1"],
                    explanationCorrect: "Абсолютно верно! Последовательность: подготовка -> опоры -> установка -> выверка -> фиксация анкерами -> контроль.",
                    explanationIncorrect: "Порядок нарушен. Правильная последовательность: 1. Подготовка фундамента. 2. Установка временных опор. 3. Опускание станка. 4. Выверка. 5. Заливка колодцев и затяжка болтов. 6. Контрольная проверка."
                },
                {
                    id: "p3_t2",
                    type: "open-question",
                    question: "Открытый вопрос: Объясните своими словами, почему выверку прецизионных станков рекомендуется проводить в ночное время или при стабильной температуре в цеху? (Ответ сохранится, и вы сможете проверить себя позже).",
                    placeholder: "Введите ваш ответ здесь...",
                    sampleAnswer: "Выверку прецизионных станков проводят при стабильной температуре, так как металлические детали станка и сам фундамент подвержены тепловому расширению. Днем в цеху работают другие станки, открываются ворота, светит солнце — возникают перепады температур. Это приводит к микродеформациям станины, из-за которых невозможно точно выставить уровень. Ночью температура стабилизируется, вибрации от соседнего оборудования прекращаются, что позволяет выполнить юстировку с максимальной точностью.",
                    explanation: "Это задание требует самопроверки. Сравните свой ответ с эталонным вариантом."
                }
            ]
        },
        // БЛОК 7: ИТОГИ (рендерится динамически)
        {
            type: "results",
            title: "Итоги урока"
        },
        // БЛОК 8: ПОЛНЫЙ ТЕКСТ
        {
            type: "fulltext",
            title: "Полный текст урока"
        }
    ]
};

// ==============================================================================
// 2. СОСТОЯНИЕ ПРИЛОЖЕНИЯ
// ==============================================================================
let state = {
    screen: 'welcome', // welcome, lesson, results, fulltext, review
    studentName: '',
    currentBlockIndex: 0,
    answers: {},       // { taskId: { value: any, isCorrect: bool, isSelfCheck: bool } }
    completedTasks: [], // массив id выполненных заданий
    isSubmitted: false  // защита от двойного клика
};

const STORAGE_KEY = 'interactive_lesson_fundaments_v1';

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { console.warn('LocalStorage save failed', e); }
}

function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed && parsed.studentName) {
                state = parsed;
                state.isSubmitted = false; // сброс блокировки при загрузке
                return true;
            }
        }
    } catch (e) { console.warn('LocalStorage load failed', e); }
    return false;
}

function clearState() {
    localStorage.removeItem(STORAGE_KEY);
    state = {
        screen: 'welcome',
        studentName: '',
        currentBlockIndex: 0,
        answers: {},
        completedTasks: [],
        isSubmitted: false
    };
}

// ==============================================================================
// 3. УТИЛИТЫ
// ==============================================================================
const app = document.getElementById('app');

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function calculateResults() {
    let totalAuto = 0;
    let correctAuto = 0;
    let selfCheckCount = 0;
    let errors = [];

    lessonData.blocks.forEach(block => {
        if (block.type === 'practice') {
            block.tasks.forEach(task => {
                if (task.type === 'open-question') {
                    if (state.answers[task.id]) selfCheckCount++;
                } else {
                    totalAuto++;
                    const ans = state.answers[task.id];
                    if (ans && ans.isCorrect) {
                        correctAuto++;
                    } else if (ans) {
                        errors.push({ taskQuestion: task.question, given: formatAnswer(task, ans.value), correct: getCorrectAnswerText(task) });
                    } else {
                        errors.push({ taskQuestion: task.question, given: "Нет ответа", correct: getCorrectAnswerText(task) });
                    }
                }
            });
        }
    });

    const percent = totalAuto > 0 ? Math.round((correctAuto / totalAuto) * 100) : 100;
    let grade = '';
    let gradeClass = '';
    if (percent >= 90) { grade = 'Отлично'; gradeClass = 'grade-excellent'; }
    else if (percent >= 75) { grade = 'Хорошо'; gradeClass = 'grade-good'; }
    else if (percent >= 60) { grade = 'Удовлетворительно'; gradeClass = 'grade-satisfactory'; }
    else { grade = 'Необходимо повторить'; gradeClass = 'grade-fail'; }

    return { totalAuto, correctAuto, incorrectAuto: totalAuto - correctAuto, selfCheckCount, percent, grade, gradeClass, errors };
}

function formatAnswer(task, value) {
    if (!value) return "Нет ответа";
    if (task.type === 'single-choice') return task.options[value];
    if (task.type === 'matching') {
        return Object.entries(value).map(([k, v]) => `${v} -> ${k}`).join(', ');
    }
    if (task.type === 'fill-blanks') {
        return Object.entries(value).map(([k, v]) => `${k}: ${v}`).join(', ');
    }
    if (task.type === 'ordering') {
        return value.map(id => task.items.find(i => i.id === id)?.text || id).join(' -> ');
    }
    return String(value);
}

function getCorrectAnswerText(task) {
    if (task.type === 'single-choice') return task.options[task.correctIndex];
    if (task.type === 'matching') {
        return task.targets.map(t => {
            const item = task.items.find(i => i.id === t.correctItemId);
            return `${item?.text} -> ${t.text}`;
        }).join('; ');
    }
    if (task.type === 'fill-blanks') {
        return task.blanks.map(b => `${b.id}: ${b.acceptedAnswers[0]}`).join(', ');
    }
    if (task.type === 'ordering') {
        return task.correctOrder.map(id => task.items.find(i => i.id === id)?.text).join(' -> ');
    }
    return "";
}

// ==============================================================================
// 4. РЕНДЕРИНГ ЭКРАНОВ
// ==============================================================================
function render() {
    app.innerHTML = '';
    app.style.animation = 'none';
    setTimeout(() => { app.style.animation = 'fadeIn 0.4s ease-in-out'; }, 10);

    switch (state.screen) {
        case 'welcome': renderWelcome(); break;
        case 'lesson': renderLesson(); break;
        case 'results': renderResults(); break;
        case 'fulltext': renderFullText(); break;
        case 'review': renderReview(); break;
    }
}

// --- WELCOME ---
function renderWelcome() {
    const hasSave = !!localStorage.getItem(STORAGE_KEY);
    
    const html = `
        <div class="card">
            <div class="card-header">
                <div class="card-title">${lessonData.title}</div>
                <div class="card-subtitle">${lessonData.discipline}</div>
            </div>
            <p>${lessonData.description}</p>
            <p><strong>Аудитория:</strong> ${lessonData.audience} | <strong>Время:</strong> ${lessonData.duration}</p>
            
            <div class="input-group" style="margin-top: 30px;">
                <label for="student-name">Введите ваши Фамилию, Имя и Отчество для начала работы:</label>
                <input type="text" id="student-name" placeholder="Иванов Иван Иванович" value="${escapeHtml(state.studentName)}">
            </div>
            
            <button class="btn btn-primary no-print" id="btn-start" style="width: 100%;">Начать урок</button>
            
            ${hasSave ? `<button class="btn btn-secondary no-print" id="btn-clear" style="width: 100%; margin-top: 10px;">Начать заново (очистить прошлый прогресс)</button>` : ''}
        </div>
    `;
    app.innerHTML = html;

    document.getElementById('btn-start').addEventListener('click', () => {
        const nameInput = document.getElementById('student-name');
        const name = nameInput.value.trim();
        if (!name) {
            nameInput.style.borderColor = 'var(--error)';
            nameInput.placeholder = 'Пожалуйста, введите ФИО!';
            return;
        }
        state.studentName = name;
        state.screen = 'lesson';
        state.currentBlockIndex = 0;
        saveState();
        render();
    });

    if (hasSave) {
        document.getElementById('btn-clear').addEventListener('click', () => {
            if (confirm('Вы уверены, что хотите удалить сохраненный прогресс и начать заново?')) {
                clearState();
                render();
            }
        });
    }
}

// --- LESSON ---
function renderLesson() {
    const block = lessonData.blocks[state.currentBlockIndex];
    if (!block) { state.screen = 'results'; saveState(); render(); return; }

    if (block.type === 'results') { state.screen = 'results'; saveState(); render(); return; }
    if (block.type === 'fulltext') { state.screen = 'fulltext'; saveState(); render(); return; }

    const progressPercent = ((state.currentBlockIndex) / (lessonData.blocks.length - 2)) * 100;
    
    let headerHtml = `
        <div class="progress-text no-print">
            <span>Этап ${state.currentBlockIndex + 1} из ${lessonData.blocks.length - 2}</span>
            <span>${block.title}</span>
        </div>
        <div class="progress-container no-print">
            <div class="progress-bar" style="width: ${Math.min(progressPercent, 100)}%"></div>
        </div>
    `;

    let contentHtml = '';
    if (block.type === 'intro' || block.type === 'theory') {
        contentHtml = renderTheoryBlock(block);
    } else if (block.type === 'practice') {
        contentHtml = renderPracticeBlock(block);
    }

    app.innerHTML = headerHtml + contentHtml;
    attachLessonEvents(block);
}

function renderTheoryBlock(block) {
    return `
        <div class="card">
            <div class="card-header">
                <div class="card-title">${block.title}</div>
            </div>
            <div class="theory-content">
                ${block.content}
            </div>
            <div class="nav-buttons no-print">
                <button class="btn btn-secondary" id="btn-prev" ${state.currentBlockIndex === 0 ? 'disabled' : ''}>Назад</button>
                <button class="btn btn-primary" id="btn-next">Далее</button>
            </div>
        </div>
    `;
}

function renderPracticeBlock(block) {
    let tasksHtml = '';
    block.tasks.forEach(task => {
        const isCompleted = state.completedTasks.includes(task.id);
        tasksHtml += `<div class="card task-card" id="task-${task.id}" data-task-id="${task.id}">`;
        tasksHtml += `<h3>${task.question}</h3>`;
        
        if (task.type === 'single-choice') {
            tasksHtml += `<ul class="options-list">`;
            task.options.forEach((opt, idx) => {
                const selected = state.answers[task.id]?.value === idx;
                const disabled = isCompleted ? 'style="pointer-events:none;"' : '';
                let cls = '';
                if (isCompleted) {
                    if (idx === task.correctIndex) cls = 'correct';
                    else if (selected) cls = 'incorrect';
                } else if (selected) cls = 'selected';
                
                tasksHtml += `<li class="option-item ${cls}" data-idx="${idx}" ${disabled}>${opt}</li>`;
            });
            tasksHtml += `</ul>`;
        } 
        else if (task.type === 'matching') {
            tasksHtml += `<div class="dnd-container">
                <div class="dnd-source">
                    <h3 style="font-size:0.9rem; color:var(--text-muted);">Элементы (перетащите):</h3>
                    <div class="dnd-list" id="source-${task.id}">`;
            
            const usedItems = isCompleted && state.answers[task.id]?.value ? Object.values(state.answers[task.id].value) : [];
            task.items.forEach(item => {
                if (!usedItems.includes(item.id)) {
                    tasksHtml += `<div class="dnd-item" draggable="true" data-item-id="${item.id}">${item.text}</div>`;
                }
            });
            
            tasksHtml += `</div></div><div class="dnd-target"><h3 style="font-size:0.9rem; color:var(--text-muted);">Назначения (бросьте сюда):</h3>`;
            
            task.targets.forEach(target => {
                const droppedId = isCompleted && state.answers[task.id]?.value ? state.answers[task.id].value[target.id] : null;
                const droppedItem = droppedId ? task.items.find(i => i.id === droppedId) : null;
                let borderStyle = '';
                if (isCompleted) {
                    borderStyle = droppedId === target.correctItemId ? 'border-color: var(--success);' : 'border-color: var(--error);';
                }
                tasksHtml += `<div class="dnd-list drop-zone" id="target-${target.id}" data-target-id="${target.id}" style="min-height: 60px; margin-bottom: 10px; ${borderStyle}">
                    <small style="color: var(--text-muted); margin-bottom: 5px; display:block;">${target.text}</small>
                    ${droppedItem ? `<div class="dnd-item" draggable="${!isCompleted}" data-item-id="${droppedItem.id}">${droppedItem.text}</div>` : ''}
                </div>`;
            });
            tasksHtml += `</div></div>`;
        }
        else if (task.type === 'fill-blanks') {
            let textHtml = task.textTemplate;
            task.blanks.forEach(blank => {
                const val = isCompleted && state.answers[task.id]?.value ? (state.answers[task.id].value[blank.id] || '') : '';
                const inputHtml = `<input type="text" class="blank-input" data-blank-id="${blank.id}" placeholder="${blank.placeholder}" value="${escapeHtml(val)}" ${isCompleted ? 'disabled' : ''} style="width: 150px; display: inline-block; margin: 0 5px;">`;
                textHtml = textHtml.replace(`{${blank.id}}`, inputHtml);
            });
            tasksHtml += `<p style="line-height: 2.5;">${textHtml}</p>`;
        }
        else if (task.type === 'ordering') {
            tasksHtml += `<div class="dnd-list" id="order-list-${task.id}" style="cursor: default;">`;
            const currentOrder = isCompleted && state.answers[task.id]?.value ? state.answers[task.id].value : task.items.map(i => i.id);
            currentOrder.forEach(id => {
                const item = task.items.find(i => i.id === id);
                if (item) {
                    tasksHtml += `<div class="dnd-item order-item" draggable="${!isCompleted}" data-item-id="${item.id}">${item.text}</div>`;
                }
            });
            tasksHtml += `</div>`;
        }
        else if (task.type === 'open-question') {
            const val = isCompleted && state.answers[task.id]?.value ? state.answers[task.id].value : '';
            tasksHtml += `<textarea class="open-textarea" data-task-id="${task.id}" placeholder="${task.placeholder}" ${isCompleted ? 'disabled' : ''}>${escapeHtml(val)}</textarea>`;
        }

        // Feedback area
        if (isCompleted && state.answers[task.id]) {
            const ans = state.answers[task.id];
            if (ans.isSelfCheck) {
                tasksHtml += `<div class="feedback info show"><strong>Самопроверка:</strong> Ваш ответ сохранен. Нажмите "Показать эталонный ответ" после завершения задания.<br><br><em>Эталонный ответ:</em> ${task.sampleAnswer}</div>`;
            } else {
                const cls = ans.isCorrect ? 'success' : 'error';
                const msg = ans.isCorrect ? task.explanationCorrect : task.explanationIncorrect;
                tasksHtml += `<div class="feedback ${cls} show">${msg}</div>`;
            }
        } else {
            tasksHtml += `<div class="feedback" id="feedback-${task.id}"></div>`;
        }

        // Check button
        if (!isCompleted) {
            tasksHtml += `<button class="btn btn-primary check-btn" data-task-id="${task.id}" style="margin-top: 15px;">Проверить ответ</button>`;
        }

        tasksHtml += `</div>`;
    });

    const allTasksCompleted = block.tasks.every(t => state.completedTasks.includes(t.id));

    return `
        <div class="card">
            <div class="card-header">
                <div class="card-title">${block.title}</div>
            </div>
            ${tasksHtml}
            <div class="nav-buttons no-print">
                <button class="btn btn-secondary" id="btn-prev" ${state.currentBlockIndex === 0 ? 'disabled' : ''}>Назад</button>
                <button class="btn btn-primary" id="btn-next" ${!allTasksCompleted ? 'disabled title="Выполните все задания"' : ''}>Далее</button>
            </div>
        </div>
    `;
}

function attachLessonEvents(block) {
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    if (btnPrev) btnPrev.addEventListener('click', () => {
        if (state.currentBlockIndex > 0) {
            state.currentBlockIndex--;
            saveState();
            render();
        }
    });

    if (btnNext) btnNext.addEventListener('click', () => {
        if (block.type === 'practice') {
            const allDone = block.tasks.every(t => state.completedTasks.includes(t.id));
            if (!allDone) return;
        }
        state.currentBlockIndex++;
        saveState();
        render();
    });

    if (block.type === 'practice') {
        setupPracticeInteractions(block);
    }
}

// ==============================================================================
// 5. ЛОГИКА ПРАКТИКИ (DRAG & DROP, INPUTS, CHECKS)
// ==============================================================================
function setupPracticeInteractions(block) {
    block.tasks.forEach(task => {
        if (state.completedTasks.includes(task.id)) return;

        if (task.type === 'single-choice') {
            const options = document.querySelectorAll(`#task-${task.id} .option-item`);
            options.forEach(opt => {
                opt.addEventListener('click', () => {
                    options.forEach(o => o.classList.remove('selected'));
                    opt.classList.add('selected');
                    if (!state.answers[task.id]) state.answers[task.id] = {};
                    state.answers[task.id].value = parseInt(opt.dataset.idx);
                    saveState();
                });
            });
        }
        else if (task.type === 'matching') {
            initMatchingDnD(task);
        }
        else if (task.type === 'ordering') {
            initOrderingDnD(task);
        }
        else if (task.type === 'fill-blanks') {
            const inputs = document.querySelectorAll(`#task-${task.id} .blank-input`);
            inputs.forEach(inp => {
                inp.addEventListener('input', () => {
                    if (!state.answers[task.id]) state.answers[task.id] = { value: {} };
                    if (!state.answers[task.id].value) state.answers[task.id].value = {};
                    state.answers[task.id].value[inp.dataset.blankId] = inp.value.trim();
                    saveState();
                });
            });
        }
        else if (task.type === 'open-question') {
            const textarea = document.querySelector(`#task-${task.id} .open-textarea`);
            if (textarea) {
                textarea.addEventListener('input', () => {
                    if (!state.answers[task.id]) state.answers[task.id] = {};
                    state.answers[task.id].value = textarea.value.trim();
                    saveState();
                });
            }
        }

        // Check button
        const checkBtn = document.querySelector(`#task-${task.id} .check-btn`);
        if (checkBtn) {
            checkBtn.addEventListener('click', () => handleCheck(task, block));
        }
    });
}

// Drag and Drop для Matching
function initMatchingDnD(task) {
    const container = document.getElementById(`task-${task.id}`);
    if (!container) return;

    let draggedItem = null;

    container.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('dnd-item')) {
            draggedItem = e.target;
            e.target.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        }
    });

    container.addEventListener('dragend', (e) => {
        if (e.target.classList.contains('dnd-item')) {
            e.target.classList.remove('dragging');
            draggedItem = null;
        }
    });

    const dropZones = container.querySelectorAll('.drop-zone');
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            zone.style.borderColor = 'var(--accent)';
        });

        zone.addEventListener('dragleave', () => {
            zone.style.borderColor = 'var(--border-color)';
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.style.borderColor = 'var(--border-color)';
            if (!draggedItem) return;

            // Если в зоне уже есть элемент, возвращаем его в source
            const existing = zone.querySelector('.dnd-item');
            if (existing && existing !== draggedItem) {
                const sourceList = document.getElementById(`source-${task.id}`);
                sourceList.appendChild(existing);
            }

            // Помещаем перетаскиваемый элемент в зону
            zone.appendChild(draggedItem);
            
            // Обновляем состояние
            if (!state.answers[task.id]) state.answers[task.id] = { value: {} };
            if (!state.answers[task.id].value) state.answers[task.id].value = {};
            
            // Собираем все ответы
            dropZones.forEach(z => {
                const item = z.querySelector('.dnd-item');
                const targetId = z.dataset.targetId;
                if (item) {
                    state.answers[task.id].value[targetId] = item.dataset.itemId;
                } else {
                    delete state.answers[task.id].value[targetId];
                }
            });
            saveState();
        });
    });

    // Возврат элемента в source при дропе на него
    const sourceList = document.getElementById(`source-${task.id}`);
    sourceList.addEventListener('dragover', (e) => e.preventDefault());
    sourceList.addEventListener('drop', (e) => {
        e.preventDefault();
        if (!draggedItem) return;
        sourceList.appendChild(draggedItem);
        
        if (!state.answers[task.id]) state.answers[task.id] = { value: {} };
        if (!state.answers[task.id].value) state.answers[task.id].value = {};
        
        dropZones.forEach(z => {
            const item = z.querySelector('.dnd-item');
            const targetId = z.dataset.targetId;
            if (item) {
                state.answers[task.id].value[targetId] = item.dataset.itemId;
            } else {
                delete state.answers[task.id].value[targetId];
            }
        });
        saveState();
    });
}

// Drag and Drop для Ordering (сортировка)
function initOrderingDnD(task) {
    const list = document.getElementById(`order-list-${task.id}`);
    if (!list) return;

    let draggedEl = null;

    list.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('order-item')) {
            draggedEl = e.target;
            setTimeout(() => e.target.classList.add('dragging'), 0);
        }
    });

    list.addEventListener('dragend', (e) => {
        if (e.target.classList.contains('order-item')) {
            e.target.classList.remove('dragging');
            draggedEl = null;
            updateOrderState(task);
        }
    });

    list.addEventListener('dragover', (e) => {
        e.preventDefault();
        const afterElement = getDragAfterElement(list, e.clientY);
        if (afterElement == null) {
            list.appendChild(draggedEl);
        } else {
            list.insertBefore(draggedEl, afterElement);
        }
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.order-item:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function updateOrderState(task) {
    const list = document.getElementById(`order-list-${task.id}`);
    const items = list.querySelectorAll('.order-item');
    const order = Array.from(items).map(el => el.dataset.itemId);
    if (!state.answers[task.id]) state.answers[task.id] = {};
    state.answers[task.id].value = order;
    saveState();
}

// Проверка ответов
function handleCheck(task, block) {
    if (state.isSubmitted) return; // Защита от двойного клика
    state.isSubmitted = true;

    const answerObj = state.answers[task.id] || {};
    const value = answerObj.value;
    let isCorrect = false;
    let isSelfCheck = false;

    if (task.type === 'single-choice') {
        if (value === undefined || value === null) {
            alert('Пожалуйста, выберите вариант ответа.');
            state.isSubmitted = false;
            return;
        }
        isCorrect = (value === task.correctIndex);
    }
    else if (task.type === 'matching') {
        if (!value || Object.keys(value).length < task.targets.length) {
            alert('Пожалуйста, распределите все элементы по категориям.');
            state.isSubmitted = false;
            return;
        }
        isCorrect = task.targets.every(t => value[t.id] === t.correctItemId);
    }
    else if (task.type === 'fill-blanks') {
        if (!value || Object.keys(value).length < task.blanks.length) {
            alert('Пожалуйста, заполните все пропуски.');
            state.isSubmitted = false;
            return;
        }
        isCorrect = task.blanks.every(b => {
            const userVal = (value[b.id] || '').toLowerCase().trim();
            return b.acceptedAnswers.some(acc => acc.toLowerCase().trim() === userVal);
        });
    }
    else if (task.type === 'ordering') {
        if (!value || value.length < task.items.length) {
            alert('Пожалуйста, расставьте все элементы.');
            state.isSubmitted = false;
            return;
        }
        isCorrect = JSON.stringify(value) === JSON.stringify(task.correctOrder);
    }
    else if (task.type === 'open-question') {
        if (!value || value.length < 10) {
            alert('Пожалуйста, дайте более развернутый ответ (минимум 10 символов).');
            state.isSubmitted = false;
            return;
        }
        isCorrect = true; // Не оценивается автоматически
        isSelfCheck = true;
    }

    // Сохраняем результат
    state.answers[task.id] = { value, isCorrect, isSelfCheck };
    state.completedTasks.push(task.id);
    saveState();

    // Перерендериваем блок практики, чтобы показать feedback и заблокировать ввод
    state.isSubmitted = false;
    render();
}

// ==============================================================================
// 6. ЭКРАН РЕЗУЛЬТАТОВ
// ==============================================================================
function renderResults() {
    const res = calculateResults();
    const now = new Date();
    const dateStr = now.toLocaleDateString('ru-RU') + ' ' + now.toLocaleTimeString('ru-RU', {hour: '2-digit', minute:'2-digit'});

    let analysis = '';
    if (res.percent >= 90) analysis = 'Превосходный результат! Вы отлично усвоили материал по фундаментам под металлорежущие станки.';
    else if (res.percent >= 75) analysis = 'Хороший результат. Вы уверенно разбираетесь в теме, но стоит обратить внимание на допущенные ошибки.';
    else if (res.percent >= 60) analysis = 'Удовлетворительный результат. Рекомендуется повторно изучить теоретические блоки, особенно там, где были допущены ошибки.';
    else analysis = 'Материал усвоен недостаточно. Настоятельно рекомендуется пройти урок заново, внимательно изучив теорию перед выполнением практики.';

    let errorsHtml = '';
    if (res.errors.length > 0) {
        errorsHtml = `<div class="card"><h3>Разбор ошибок</h3>`;
        res.errors.forEach(err => {
            errorsHtml += `
                <div class="review-item rev-incorrect">
                    <p><strong>Задание:</strong> ${err.taskQuestion}</p>
                    <p><strong>Ваш ответ:</strong> ${err.given}</p>
                    <p><strong>Правильный ответ:</strong> ${err.correct}</p>
                </div>
            `;
        });
        errorsHtml += `</div>`;
    }

    const html = `
        <div class="card no-print" style="text-align: center;">
            <h2 style="color: var(--text-main);">Урок завершен!</h2>
            <p>Спасибо за работу, <strong>${escapeHtml(state.studentName)}</strong>.</p>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title">Итоговые результаты</div>
                <div class="card-subtitle">${lessonData.title} | Завершено: ${dateStr}</div>
            </div>

            <div style="text-align: center;">
                <div class="grade-badge ${res.gradeClass}">${res.grade}</div>
                <p style="font-size: 1.2rem; margin-top: 10px;">Процент выполнения: <strong style="color: var(--accent);">${res.percent}%</strong></p>
            </div>

            <div class="results-grid" style="margin-top: 30px;">
                <div class="result-card">
                    <div class="result-value" style="color: var(--success);">${res.correctAuto}</div>
                    <div class="result-label">Правильных ответов</div>
                </div>
                <div class="result-card">
                    <div class="result-value" style="color: var(--error);">${res.incorrectAuto}</div>
                    <div class="result-label">Неправильных ответов</div>
                </div>
                <div class="result-card">
                    <div class="result-value" style="color: var(--warning);">${res.selfCheckCount}</div>
                    <div class="result-label">Требуют самопроверки</div>
                </div>
                <div class="result-card">
                    <div class="result-value">${res.totalAuto + res.selfCheckCount}</div>
                    <div class="result-label">Всего заданий</div>
                </div>
            </div>

            <div class="card" style="background: var(--bg-input); border: 1px solid var(--border-color);">
                <h3>Анализ результата</h3>
                <p>${analysis}</p>
            </div>
        </div>

        ${errorsHtml}

        <div class="card no-print" style="display: flex; flex-wrap: wrap; gap: 15px; justify-content: center;">
            <button class="btn btn-secondary" id="btn-review">Посмотреть мои ответы</button>
            <button class="btn btn-secondary" id="btn-fulltext">Полный текст урока</button>
            <button class="btn btn-primary" id="btn-print">Распечатать результаты</button>
            <button class="btn btn-danger" id="btn-restart">Пройти заново</button>
        </div>
    `;
    app.innerHTML = html;

    document.getElementById('btn-review').addEventListener('click', () => { state.screen = 'review'; render(); });
    document.getElementById('btn-fulltext').addEventListener('click', () => { state.screen = 'fulltext'; render(); });
    document.getElementById('btn-print').addEventListener('click', () => window.print());
    document.getElementById('btn-restart').addEventListener('click', () => {
        if (confirm('Начать урок заново? Предыдущие результаты будут удалены.')) {
            clearState();
            render();
        }
    });
}

// ==============================================================================
// 7. ЭКРАН ПРОСМОТРА ОТВЕТОВ (REVIEW)
// ==============================================================================
function renderReview() {
    let html = `
        <div class="card no-print">
            <div class="card-header">
                <div class="card-title">Подробный разбор ваших ответов</div>
            </div>
            <button class="btn btn-secondary" id="btn-back-results">Назад к результатам</button>
        </div>
    `;

    lessonData.blocks.forEach(block => {
        if (block.type !== 'practice') return;
        html += `<div class="card"><h2>${block.title}</h2>`;
        
        block.tasks.forEach(task => {
            const ans = state.answers[task.id];
            let statusClass = 'rev-self';
            let statusText = 'Требует самопроверки';
            
            if (ans && !ans.isSelfCheck) {
                if (ans.isCorrect) { statusClass = 'rev-correct'; statusText = 'Верно'; }
                else { statusClass = 'rev-incorrect'; statusText = 'Неверно'; }
            } else if (!ans) {
                statusClass = 'rev-incorrect'; statusText = 'Не выполнено';
            }

            html += `
                <div class="review-item ${statusClass}">
                    <p><strong>Задание:</strong> ${task.question}</p>
                    <p><strong>Ваш ответ:</strong> ${ans ? formatAnswer(task, ans.value) : 'Нет ответа'}</p>
                    ${!ans?.isSelfCheck && task.type !== 'open-question' ? `<p><strong>Правильный ответ:</strong> ${getCorrectAnswerText(task)}</p>` : ''}
                    ${task.type === 'open-question' ? `<p><strong>Эталонный ответ:</strong> ${task.sampleAnswer}</p>` : ''}
                    <p><strong>Пояснение:</strong> ${ans?.isSelfCheck ? task.explanation : (ans?.isCorrect ? task.explanationCorrect : task.explanationIncorrect)}</p>
                    <p><strong>Результат:</strong> ${statusText}</p>
                </div>
            `;
        });
        html += `</div>`;
    });

    app.innerHTML = html;
    document.getElementById('btn-back-results').addEventListener('click', () => { state.screen = 'results'; render(); });
}

// ==============================================================================
// 8. ПОЛНЫЙ ТЕКСТ УРОКА
// ==============================================================================
function renderFullText() {
    let theoryContent = '';
    lessonData.blocks.forEach(block => {
        if (block.type === 'intro' || block.type === 'theory') {
            theoryContent += `<h2>${block.title}</h2>${block.content}`;
        }
    });

    const html = `
        <div class="card no-print">
            <div class="card-header">
                <div class="card-title">Полный текст урока</div>
            </div>
            <p>Здесь собран весь теоретический материал для повторения и подготовки к занятиям.</p>
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <button class="btn btn-primary" onclick="window.print()">Распечатать / Сохранить в PDF</button>
                <button class="btn btn-secondary" id="btn-back-from-text">Назад</button>
            </div>
        </div>
        <div class="card full-text-content">
            ${theoryContent}
        </div>
    `;
    app.innerHTML = html;
    
    document.getElementById('btn-back-from-text').addEventListener('click', () => {
        // Возвращаемся туда, откуда пришли
        if (state.currentBlockIndex >= lessonData.blocks.length - 1) {
            state.screen = 'results';
        } else {
            state.screen = 'lesson';
        }
        render();
    });
}

// ==============================================================================
// 9. ИНИЦИАЛИЗАЦИЯ
// ==============================================================================
document.addEventListener('DOMContentLoaded', () => {
    const restored = loadState();
    if (restored && state.screen !== 'welcome') {
        // Если была незавершенная попытка, продолжаем
        render();
    } else {
        state.screen = 'welcome';
        render();
    }
});
