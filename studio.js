const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav?.classList.toggle('open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  });
});

const copy = {
  'Делаем сайты для малого бизнеса по всему Казахстану': ['Қазақстандағы шағын бизнеске сайт жасаймыз', 'Websites for small businesses across Kazakhstan'],
  'Что делаем': ['Не істейміз', 'What we do'], 'Цены': ['Бағалар', 'Pricing'], 'Концепты': ['Үлгілер', 'Concepts'], 'Как работаем': ['Қалай жұмыс істейміз', 'How we work'], 'Вопросы': ['Сұрақтар', 'FAQ'],
  'Обсудить проект': ['Жобаны талқылау', 'Discuss your project'], 'ВЕБ-СТУДИЯ · КАЗАХСТАН': ['ВЕБ-СТУДИЯ · ҚАЗАҚСТАН', 'WEB STUDIO · KAZAKHSTAN'],
  'Ваш бизнес.': ['Сіздің бизнесіңіз.', 'Your business.'], 'Видно сразу.': ['Бірден көзге түседі.', 'Seen at a glance.'],
  'Создаём понятные сайты для кофеен, салонов и локальных брендов — чтобы клиент быстро понял, что вы предлагаете и как к вам обратиться.': ['Кофеханаларға, салондарға және жергілікті брендтерге түсінікті сайт жасаймыз — клиент сіздің ұсынысыңызды бірден түсініп, оңай байланыса алуы үшін.', 'We build clear websites for cafés, salons and local brands, so customers quickly understand what you offer and how to reach you.'],
  'Обсудить сайт': ['Сайтты талқылау', 'Discuss a website'], 'Смотреть концепты': ['Үлгілерді көру', 'View concepts'], 'Без сложных слов.': ['Күрделі сөзсіз.', 'No jargon.'], 'С вниманием к вашему делу.': ['Ісіңізге мұқият қараймыз.', 'We care about your business.'], 'Работаем онлайн': ['Онлайн жұмыс істейміз', 'Working online'], 'по Казахстану': ['Қазақстан бойынша', 'across Kazakhstan'],
  'ВАШ БИЗНЕС': ['СІЗДІҢ БИЗНЕСІҢІЗ', 'YOUR BUSINESS'], 'в своём': ['өзінің', 'in its own'], 'цифровом доме': ['цифрлық кеңістігінде', 'digital home'], 'МЕНЮ　 О НАС　 КОНТАКТЫ': ['МӘЗІР　 БІЗ ТУРАЛЫ　 БАЙЛАНЫС', 'MENU　 ABOUT　 CONTACT'], 'ЗАКАЗАТЬ ↗': ['ТАПСЫРЫС БЕРУ ↗', 'ORDER ↗'], 'КОФЕ И ХОРОШЕЕ НАСТРОЕНИЕ': ['КОФЕ ЖӘНЕ ЖАҚСЫ КӨҢІЛ-КҮЙ', 'COFFEE AND A GOOD MOOD'], 'Начни': ['Баста', 'Start'], 'день': ['күніңді', 'your day'], 'вкусно.': ['дәмді баста.', 'with a good taste.'], 'Загляни на чашку кофе и останься подольше.': ['Кофе ішуге кел де, көбірек кідіре тұр.', 'Drop by for a coffee and stay a little longer.'], 'НАЙТИ НАС': ['БІЗДІ ТАБУ', 'FIND US'], 'СВЕЖИЙ КОФЕ · СВОИ ЛЮДИ': ['ЖАҢА КОФЕ · ЖАҚЫН АДАМДАР', 'FRESH COFFEE · GOOD PEOPLE'], 'Красиво.': ['Әдемі.', 'Beautiful.'], 'Понятно.': ['Түсінікті.', 'Clear.'], 'По делу.': ['Іске сай.', 'To the point.'], '01 — САЙТЫ ДЛЯ БИЗНЕСА': ['01 — БИЗНЕСКЕ АРНАЛҒАН САЙТТАР', '01 — WEBSITES FOR BUSINESS'], 'ПРОКРУТИТЕ ВНИЗ ↓': ['ТӨМЕНГЕ ЖЫЛЖЫТЫҢЫЗ ↓', 'SCROLL DOWN ↓'],
  'САЙТЫ': ['САЙТТАР', 'WEBSITES'], 'ДИЗАЙН': ['ДИЗАЙН', 'DESIGN'], 'ЗАПУСК': ['ІСКЕ ҚОСУ', 'LAUNCH'], 'РЕКЛАМА': ['ЖАРНАМА', 'ADVERTISING'], 'ЧТО МЫ ДЕЛАЕМ': ['НЕ ІСТЕЙМІЗ', 'WHAT WE DO'], 'Не просто': ['Жай ғана емес', 'More than'], '«сделать сайт».': ['«сайт жасау».', '“building a website.”'],
  'Собираем онлайн-присутствие вокруг главного: чтобы человек за несколько секунд понял, чем вы полезны, захотел выбрать вас и легко связался с вами.': ['Онлайндағы бейнеңізді басты нәрсеге негіздейміз: адам бірнеше секундта не ұсынатыныңызды түсініп, сізді таңдап, оңай байланыса алуы керек.', 'We shape your online presence around what matters: visitors should understand your offer, choose you and get in touch with ease.'], 'Расскажите о своей задаче': ['Міндетіңізді айтып беріңіз', 'Tell us what you need'],
  '01 / ВЕБ-ДИЗАЙН': ['01 / ВЕБ-ДИЗАЙН', '01 / WEB DESIGN'], 'Сайт, который': ['Сайт сіз туралы', 'A website that'], 'говорит за вас.': ['өзі айтып береді.', 'speaks for you.'], 'Лендинг или сайт-визитка с услугами, ценами, адресом и понятным следующим шагом.': ['Қызметтер, бағалар, мекенжай және түсінікті әрекет батырмасы бар лендинг не визитка-сайт.', 'A landing page or business site with services, prices, location and a clear next step.'], 'ваш': ['сіздің', 'your'], 'сайт': ['сайтыңыз', 'site'],
  '02 / СТРУКТУРА И ТЕКСТ': ['02 / ҚҰРЫЛЫМ ЖӘНЕ МӘТІН', '02 / STRUCTURE AND COPY'], 'Порядок': ['Барлығы ретімен', 'Everything'], 'в каждой детали.': ['әр бөлшегіне дейін.', 'in its right place.'], 'Помогаем показать ваши сильные стороны без перегруженных страниц и непонятных формулировок.': ['Артық ақпарат пен түсініксіз сөздерсіз, бизнесіңіздің артықшылықтарын көрсетуге көмектесеміз.', 'We present your strengths without cluttered pages or confusing copy.'],
  '03 / ЗАПУСК И РЕКЛАМА': ['03 / ІСКЕ ҚОСУ ЖӘНЕ ЖАРНАМА', '03 / LAUNCH AND ADS'], 'От идеи': ['Идеядан', 'From idea'], 'до первых кликов.': ['алғашқы басуға дейін.', 'to the first clicks.'], 'Подключаем домен и помогаем подготовить сайт к запуску рекламной кампании.': ['Доменді қосып, сайтты жарнама науқанына дайындауға көмектесеміз.', 'We connect the domain and help prepare the site for an ad campaign.'], 'Состав работ, стоимость и сроки согласуем до старта — после короткого разговора о вашем проекте.': ['Жұмыс көлемін, бағасы мен мерзімін жобаңызды қысқаша талқылағаннан кейін, бастамай тұрып келісеміз.', 'We agree on scope, price and timing before work begins, after a short project conversation.'],
  'ЦЕНЫ': ['БАҒАЛАР', 'PRICING'], 'СТАРТОВЫЕ ПАКЕТЫ': ['БАСТАПҚЫ ПАКЕТТЕР', 'STARTER PACKAGES'], 'Честный старт.': ['Түсінікті бастау.', 'A clear start.'], 'Понятный объём.': ['Нақты жұмыс көлемі.', 'A defined scope.'], 'Точная стоимость зависит от страниц, языков и функций. Зафиксируем её до начала работы.': ['Нақты баға беттер санына, тілдерге және функцияларға байланысты. Жұмыс басталғанға дейін бағасын бекітеміз.', 'The final price depends on pages, languages and features. We confirm it before work starts.'],
  '01 / ОДНА СТРАНИЦА': ['01 / БІР БЕТ', '01 / ONE PAGE'], 'Лендинг': ['Лендинг', 'Landing page'], 'Структура под одну услугу': ['Бір қызметке арналған құрылым', 'Structure for one service'], 'Адаптация для телефона': ['Телефонға бейімдеу', 'Mobile-friendly layout'], 'Кнопки связи и заявка': ['Байланыс батырмалары мен өтінім', 'Contact buttons and inquiry form'], 'Обсудить лендинг': ['Лендингті талқылау', 'Discuss a landing page'],
  '02 / ДО 5 СТРАНИЦ': ['02 / 5 БЕТКЕ ДЕЙІН', '02 / UP TO 5 PAGES'], 'Сайт-визитка': ['Визитка-сайт', 'Business website'], 'Услуги, о бизнесе и контакты': ['Қызметтер, бизнес туралы және байланыс', 'Services, about and contact pages'], 'Адаптивный дизайн': ['Бейімделетін дизайн', 'Responsive design'], 'Понятная навигация': ['Түсінікті навигация', 'Clear navigation'], 'Обсудить сайт': ['Сайтты талқылау', 'Discuss a website'], 'ПОПУЛЯРНЫЙ': ['ТАНЫМАЛ', 'POPULAR'], 'СТАРТ': ['БАСТАУ', 'START'],
  '03 / ДО 3 ЯЗЫКОВ': ['03 / 3 ТІЛГЕ ДЕЙІН', '03 / UP TO 3 LANGUAGES'], 'Многоязычный сайт': ['Көптілді сайт', 'Multilingual website'], 'Русский, казахский, английский': ['Орыс, қазақ, ағылшын тілдері', 'Russian, Kazakh and English'], 'Переключатель языка': ['Тіл ауыстырғыш', 'Language switcher'], 'Страницы и формы связи': ['Беттер мен байланыс формалары', 'Pages and contact forms'], 'Обсудить языки': ['Тілдерді талқылау', 'Discuss languages'], 'Домен, хостинг, рекламный бюджет и подготовка переводов оплачиваются отдельно. Это стартовые цены для небольших проектов; финальную смету согласуем после брифа.': ['Домен, хостинг, жарнама бюджеті және аудармаларды дайындау бөлек төленеді. Бұл шағын жобаларға арналған бастапқы баға; нақты сметаны брифтен кейін келісеміз.', 'Domain, hosting, ad spend and translation preparation are separate. These are starter prices for small projects; we confirm the final quote after a brief.'],
  'КОМАНДА · 03 ЧЕЛОВЕКА': ['КОМАНДА · 3 АДАМ', 'TEAM · 3 PEOPLE'], 'У каждого —': ['Әрқайсымыздың', 'Each of us has'], 'своя часть работы.': ['өз міндеті бар.', 'a clear role.'], 'Марк Лысенко': ['Марк Лысенко', 'Mark Lysenko'], 'Клиентский менеджер · собирает задачу, держит связь и следит за договорённостями.': ['Клиент менеджері · міндетті анықтап, байланыста болып, келісімдерді қадағалайды.', 'Client manager · clarifies the brief, stays in touch and keeps track of agreements.'], 'Тагир Призняков': ['Тагир Призняков', 'Tagir Priznyakov'], 'Создание сайтов · продумывает структуру, дизайн и адаптацию для экранов.': ['Сайт жасау · құрылымды, дизайнды және экрандарға бейімдеуді ойластырады.', 'Website creation · plans the structure, design and responsive layout.'], 'Алмаз Майкин': ['Алмаз Майкин', 'Almaz Maikin'], 'Реклама и продвижение · помогает подготовить запуск и привлечение посетителей.': ['Жарнама және ілгерілету · науқанды бастауға және аудитория тартуға көмектеседі.', 'Advertising and promotion · helps prepare campaigns and attract visitors.'], 'Мы только начинаем, поэтому не выдаём демо-концепты за клиентские кейсы. До старта согласуем задачу, объём, сроки и цену; промежуточный вариант покажем вам, а перед сдачей проверим сайт на телефоне и компьютере. Работаем с бизнесами по всему Казахстану.': ['Біз енді бастап жатырмыз, сондықтан демо-үлгілерді клиент жобасы деп көрсетпейміз. Бастамас бұрын міндетті, жұмыс көлемін, мерзім мен бағаны келісеміз; аралық нұсқаны көрсетіп, тапсырар алдында сайтты телефон мен компьютерде тексереміз. Қазақстанның барлық өңіріндегі бизнеспен жұмыс істейміз.', 'We are just starting, so we label demo concepts honestly. Before work begins, we agree on the brief, scope, timeline and price; we show you a draft and check the site on phones and computers before handoff. We work with businesses across Kazakhstan.'],
  'КАК МОЖЕТ ВЫГЛЯДЕТЬ': ['ҚАНДАЙ БОЛУЫ МҮМКІН', 'WHAT IT COULD LOOK LIKE'], 'Ваше дело —': ['Сіздің бизнесіңіз', 'Your business'], 'в центре внимания.': ['назарда.', 'in the spotlight.'], 'Несколько направлений для демонстрации подхода. Это концепты, а не сайты реальных клиентов.': ['Біздің тәсілді көрсетуге арналған бірнеше үлгі. Бұлар нақты клиенттердің сайттары емес, концепттер.', 'A few concepts to show our approach. These are demos, not websites for real clients.'], 'КОНЦЕПТ 01': ['ҮЛГІ 01', 'CONCEPT 01'], 'Кофейня': ['Кофехана', 'Café'], 'ЛЕНДИНГ': ['ЛЕНДИНГ', 'LANDING PAGE'], 'КОНЦЕПТ 02': ['ҮЛГІ 02', 'CONCEPT 02'], 'Студия красоты': ['Сұлулық студиясы', 'Beauty studio'], 'САЙТ-ВИЗИТКА': ['ВИЗИТКА-САЙТ', 'BUSINESS WEBSITE'], 'КОНЦЕПТ 03': ['ҮЛГІ 03', 'CONCEPT 03'], 'Ветеринарная клиника': ['Ветеринарлық клиника', 'Veterinary clinic'], 'ОБСУДИТЬ САЙТ ↗': ['САЙТТЫ ТАЛҚЫЛАУ ↗', 'DISCUSS A WEBSITE ↗'], 'У каждого бизнеса свой характер.': ['Әр бизнестің өз мінезі бар.', 'Every business has its own character.'], 'Сайт тоже должен быть своим.': ['Сайтыңыз да соған сай болуы керек.', 'Your website should feel just as unique.'], 'Сделать мой сайт': ['Сайтымды жасау', 'Build my website'],
  'КАК РАБОТАЕМ': ['ҚАЛАЙ ЖҰМЫС ІСТЕЙМІЗ', 'HOW WE WORK'], 'Понятный процесс.': ['Түсінікті үдеріс.', 'A clear process.'], 'Без тумана.': ['Артық түсініксіздіксіз.', 'No guesswork.'], 'Вы всегда знаете, что происходит и какой следующий шаг.': ['Сіз жұмыстың қай кезеңде екенін және келесі қадамды әрдайым білесіз.', 'You always know what is happening and what comes next.'], 'Знакомимся': ['Танысамыз', 'We get to know your business'], 'Обсуждаем бизнес, клиентов и задачу сайта. Без технического допроса.': ['Бизнесіңізді, клиенттеріңізді және сайт міндетін талқылаймыз. Күрделі техникалық сұрақтарсыз.', 'We discuss your business, customers and website goals, without a technical interrogation.'], 'Собираем концепцию': ['Тұжырымдама жасаймыз', 'We shape the concept'], 'Согласуем структуру, стиль и содержание до того, как уйдём в детали.': ['Бөлшектерге кіріспей тұрып құрылымды, стильді және мазмұнды келісеміз.', 'We agree on structure, style and content before moving into details.'], 'Делаем и показываем': ['Жасап, көрсетеміз', 'We build and share progress'], 'Создаём адаптивный сайт, чтобы он аккуратно работал на телефоне и компьютере.': ['Телефонда да, компьютерде де дұрыс көрінетін бейімделген сайт жасаймыз.', 'We build a responsive website that works well on phones and computers.'], 'Публикуем': ['Жариялаймыз', 'We publish'], 'Помогаем подключить домен и передаём понятную инструкцию по сайту.': ['Доменді қосуға көмектесіп, сайтты басқару нұсқаулығын береміз.', 'We help connect the domain and provide a clear guide to the site.'],
  'Хороший сайт не кричит.': ['Жақсы сайт айқайламайды.', 'A good website does not shout.'], 'Он': ['Ол', 'It'], 'помогает выбрать вас.': ['сізді таңдауға көмектеседі.', 'helps people choose you.'], 'USH DIGITAL · ПОДХОД К РАБОТЕ': ['USH DIGITAL · ЖҰМЫС ТӘСІЛІ', 'USH DIGITAL · OUR APPROACH'], 'ЧАСТЫЕ ВОПРОСЫ': ['ЖИІ ҚОЙЫЛАТЫН СҰРАҚТАР', 'FREQUENTLY ASKED QUESTIONS'], 'Сначала': ['Әуелі', 'First'], 'разберёмся.': ['анықтап алайық.', 'let’s make it clear.'], 'Сколько стоит сайт?': ['Сайт қанша тұрады?', 'How much does a website cost?'], 'Стоимость зависит от количества страниц и нужных функций. Сначала обсуждаем задачу и состав работ, затем называем цену до начала разработки.': ['Баға беттер саны мен қажетті функцияларға байланысты. Алдымен міндетті талқылап, жұмыс көлемін анықтаймыз да, әзірлеу басталғанға дейін бағасын айтамыз.', 'The price depends on the number of pages and features. We discuss the brief and scope first, then confirm the price before development starts.'], 'У меня нет готовых текстов и фотографий': ['Дайын мәтіндерім мен фотоларым жоқ', 'I do not have final copy or photos'], 'Это не мешает начать. Вместе определим, какие материалы нужны, и подскажем, как подготовить их для сайта.': ['Бұл жұмысты бастауға кедергі емес. Қандай материалдар қажет екенін анықтап, сайтқа қалай дайындау керегін айтамыз.', 'That is fine. We will identify what is needed and explain how to prepare the material for your site.'], 'Сайт будет нормально смотреться на телефоне?': ['Сайт телефонда дұрыс көріне ме?', 'Will the site work well on phones?'], 'Да, макет проектируется для мобильных экранов и компьютеров. Основные кнопки и информация будут удобны для просмотра с телефона.': ['Иә, сайт телефон мен компьютер экранына бейімделеді. Негізгі батырмалар мен ақпаратты телефоннан қолдану ыңғайлы болады.', 'Yes. The layout is designed for phones and computers, with key information and buttons easy to use on mobile.'], 'Вы сможете запустить рекламу?': ['Жарнаманы іске қоса аласыздар ма?', 'Can you launch ads?'], 'Можем обсудить подготовку сайта к рекламе и настройку кампании отдельно. Результат рекламы зависит от предложения, аудитории и бюджета.': ['Сайтты жарнамаға дайындау мен науқанды баптауды бөлек талқылай аламыз. Нәтиже ұсынысқа, аудиторияға және бюджетке байланысты.', 'We can discuss ad setup separately. Results depend on the offer, audience and budget.'],
  'ДАВАЙТЕ ОБСУДИМ': ['ТАЛҚЫЛАЙЫҚ', 'LET’S TALK'], 'Расскажите,': ['Айтып беріңіз,', 'Tell us'], 'что строите.': ['не жасағыңыз келеді.', 'what you are building.'], 'Напишите пару слов о бизнесе — мы ответим, какой сайт подойдёт и с чего начать.': ['Бизнесіңіз туралы қысқаша жазыңыз — қандай сайт керегін және неден бастауға болатынын айтамыз.', 'Tell us a little about your business. We will suggest a suitable website and a place to start.'], 'Первая беседа — чтобы понять задачу.': ['Алғашқы әңгіме — міндетті түсіну үшін.', 'The first conversation is to understand the brief.'], 'Никаких обязательств.': ['Міндеттеме жоқ.', 'No obligation.'], 'НОВЫЙ ПРОЕКТ': ['ЖАҢА ЖОБА', 'NEW PROJECT'], 'Коротко о задаче': ['Жоба туралы қысқаша', 'A quick project brief'], 'ЧЕМ ЗАНИМАЕТСЯ ВАШ БИЗНЕС?': ['БИЗНЕСІҢІЗ НЕМЕН АЙНАЛЫСАДЫ?', 'WHAT DOES YOUR BUSINESS DO?'], 'КАК С ВАМИ СВЯЗАТЬСЯ?': ['СІЗБЕН ҚАЛАЙ БАЙЛАНЫСУҒА БОЛАДЫ?', 'HOW CAN WE CONTACT YOU?'], 'Подготовить сообщение': ['Хабарлама дайындау', 'Prepare message'], 'Откроется WhatsApp с готовым текстом. Номер команды подключается перед запуском сайта.': ['WhatsApp-та дайын мәтіні бар хабарлама ашылады.', 'WhatsApp will open with a ready-to-send message.'], 'Сайты для бизнеса': ['Бизнеске арналған сайттар', 'Websites for business'], 'с характером.': ['өзіндік сипаты бар.', 'with character.'], 'Связаться ↗': ['Байланысу ↗', 'Get in touch ↗'], '© 2026 USH DIGITAL · КОНЦЕПТ САЙТА СТУДИИ': ['© 2026 USH DIGITAL · СТУДИЯ САЙТЫНЫҢ ҮЛГІСІ', '© 2026 USH DIGITAL · STUDIO WEBSITE CONCEPT']
};

copy['Нажмите кнопку — откроется WhatsApp с готовым сообщением, которое можно отправить.'] = ['Батырманы басыңыз — жіберуге дайын хабарламасы бар WhatsApp ашылады.', 'Click the button to open WhatsApp with a message ready to send.'];
const languageNames = ['ru', 'kk', 'en'];
const languageNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) {
  const node = textWalker.currentNode;
  const original = node.nodeValue;
  const trimmed = original.trim();
  if (trimmed && copy[trimmed]) languageNodes.push({ node, original, trimmed });
}

const pageTitle = {
  ru: 'USH Digital — сайты для малого бизнеса в Казахстане',
  kk: 'USH Digital — Қазақстандағы шағын бизнеске арналған сайттар',
  en: 'USH Digital — websites for small businesses in Kazakhstan'
};
const pageDescription = {
  ru: 'USH Digital создаёт сайты для кофеен, салонов и малого бизнеса по всему Казахстану.',
  kk: 'USH Digital Қазақстан бойынша кофеханаларға, салондарға және шағын бизнеске сайт жасайды.',
  en: 'USH Digital builds websites for cafés, salons and small businesses across Kazakhstan.'
};

function setLanguage(language) {
  const index = languageNames.indexOf(language);
  if (index < 0) return;
  languageNodes.forEach(({ node, original, trimmed }) => {
    const start = original.match(/^\s*/)?.[0] || '';
    const end = original.match(/\s*$/)?.[0] || '';
    const translated = language === 'ru' ? trimmed : copy[trimmed][index - 1];
    node.nodeValue = `${start}${translated}${end}`;
  });
  document.documentElement.lang = language;
  document.title = pageTitle[language];
  document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription[language]);
  const placeholders = {
    ru: ['Например, кофейня или салон', 'WhatsApp или Instagram'],
    kk: ['Мысалы, кофехана немесе салон', 'WhatsApp немесе Instagram'],
    en: ['For example, a café or salon', 'WhatsApp or Instagram']
  };
  document.querySelector('#business')?.setAttribute('placeholder', placeholders[language][0]);
  document.querySelector('#contact-method')?.setAttribute('placeholder', placeholders[language][1]);
  const navLabels = {ru:'Главная навигация',kk:'Негізгі мәзір',en:'Main navigation'};
  const menuLabels = {ru:'Открыть меню',kk:'Мәзірді ашу',en:'Open menu'};
  document.querySelector('.nav')?.setAttribute('aria-label', navLabels[language]);
  menuButton?.setAttribute('aria-label', menuLabels[language]);
  document.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  try { localStorage.setItem('ush-digital-language', language); } catch {}
}

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});
let savedLanguage = 'ru';
try { savedLanguage = localStorage.getItem('ush-digital-language') || 'ru'; } catch {}
if (savedLanguage && savedLanguage !== 'ru') setLanguage(savedLanguage);

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((section) => revealObserver.observe(section));

const WHATSAPP_NUMBER = '77779837579';
const form = document.querySelector('.contact-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = form.querySelector('.form-status');
  const data = new FormData(form);
  const business = String(data.get('business') || '').trim();
  const preferredContact = String(data.get('contact') || '').trim();
  const language = languageNames.includes(document.documentElement.lang) ? document.documentElement.lang : 'ru';
  const messages = {
    ru: `Здравствуйте! Хочу обсудить сайт для бизнеса: ${business}. Связаться со мной: ${preferredContact}.`,
    kk: `Сәлеметсіз бе! ${business} бизнесіне сайтты талқылағым келеді. Менімен байланысу: ${preferredContact}.`,
    en: `Hello! I would like to discuss a website for my business: ${business}. You can reach me at: ${preferredContact}.`
  };
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messages[language])}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  status.textContent = language === 'kk' ? 'WhatsApp-та дайын хабарлама ашылды.' : language === 'en' ? 'WhatsApp opened with your message.' : 'Открыли WhatsApp с готовым сообщением.';
});
