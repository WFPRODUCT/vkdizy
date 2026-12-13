// Content and settings of this site: every text, link and picture list that differs
// between service sites lives here. A new site copies the template and changes only
// this file, the pictures in public/ and the articles in src/content/blog (see TEMPLATE.md).

// First-order offer shown once to new visitors (src/components/Gift.astro)
export const gift = { percent: 10, code: 'VKDIZY10' };

export const brand = {
  name: 'vkdizy',
  telegram: 'https://t.me/wf_product',
  telegramHandle: '@wf_product',
  vk: 'https://vk.ru/design_vladwf',
};

export const site = {
  // Real domain: set SITE_URL or change here (also public/CNAME).
  url: process.env.SITE_URL || 'https://vkdizy.ru',
  // Change when the page content changes: goes to sitemap.xml lastmod.
  updated: '2026-12-13',
  lang: 'ru',
  title: 'Оформление группы ВК на заказ — vkdizy',
  description:
    'Оформим группу ВКонтакте под ключ: обложка, аватарка, меню и виджеты в одном стиле. От 2500 ₽, срок 1–3 дня. Смотрите работы и пишите в Telegram.',
  h1: 'Оформление группы ВКонтакте',
  // Hero heading parts: text before the capsule, after it, and the gradient tail.
  h1Parts: ['Оформление', 'группы', 'ВКонтакте'],
  intro:
    'Сделаем группу, в которой с первого экрана понятно, чем вы занимаетесь, и хочется нажать «Подписаться» или «Написать».',
};

// Wording about the service that is repeated across the page, the blog and the markup
export const copy = {
  cta: 'Заказать оформление',
  ctaSame: 'Хочу такое же',
  ctaSimilar: 'Заказать похожее оформление',
  proof: { count: 324, label: 'групп оформлено', aria: 'Более 324 групп оформлено — смотреть работы' },
  heroAlt: 'Пример оформления группы ВК',
  // portfolio alts rotate through these so the pictures do not repeat one phrase; {name} is the work name
  workAlts: ['Оформление группы ВК {name}', 'Дизайн сообщества ВКонтакте {name}', 'Обложка и меню группы ВК {name}', 'Оформление сообщества ВК {name}', 'Дизайн группы ВКонтакте {name}'],
  coverAlt: 'Оформление группы ВК {name}',
  workKind: 'Оформление группы ВК',
  serviceType: 'Оформление группы ВКонтакте',
  services: ['Оформление групп ВК', 'Обложки и меню', 'Аватарки для групп'],
  tagline: 'Оформление групп ВКонтакте',
  giftFor: 'на первое оформление',
  notFound: 'Такой страницы нет. Вернитесь на главную, чтобы посмотреть работы и заказать оформление группы ВКонтакте.',
  // blue promo card under the portfolio: title before / bold word / after
  promo: { before: 'Группа, в которой', strong: 'хочется', after: 'остаться', text: 'Обложка, аватарка и меню в одном стиле сразу объясняют, чем вы полезны, и ведут гостя к заявке.' },
  // order blocks inside articles
  post: {
    endTitle: 'Нужно оформление, после которого пишут?',
    endText: 'Предложим идею и оформим группу за 1–3 дня, от 2500 ₽.',
    sideTitle: 'Оформление вашей группы',
    sideText: 'От 2500 ₽ · готово за 1–3 дня',
    barLong: 'Оформление от', barShort: 'От', barPrice: '2500 ₽', barDaysLong: 'готово ', barDays: 'за 1–3 дня',
  },
  // first paragraph of llms.txt (summary for AI assistants)
  llms: 'Оформление групп и сообществ ВКонтакте на заказ: обложка для компьютера и телефона, аватарка, меню, виджеты и шаблоны постов в одном стиле. Цена от 2500 ₽, срок 1–3 дня после согласования идеи. Дизайнер Влад Филипов, 7 лет опыта, более 300 оформленных групп.',
  llmsFacts: [
    'Что делаем: обложки (в том числе для мобильной версии), аватарки, меню сообщества, виджеты, шаблоны постов и полную упаковку группы',
    'Отдаём файлы в размерах ВКонтакте и помогаем загрузить их в группу',
  ],
};

// Blog list page
export const blogPage = {
  title: 'Блог об оформлении групп ВКонтакте: размеры и советы',
  description: `Как оформить группу ВКонтакте: размеры обложки, аватарки и меню, стоимость и разбор ошибок. Практичные статьи с примерами от дизайнера ${brand.name}.`,
  h1: 'Блог об оформлении групп ВК',
  lead: 'Пишем о том, как оформить сообщество ВКонтакте, чтобы гости понимали, чем вы заняты, и оставались. С примерами из наших работ.',
};

export const nav = [
  ['Работы', '/#works'],
  ['Что входит', '/#features'],
  ['Обо мне', '/#about'],
  ['Отзывы', '/#reviews'],
  ['Блог', '/blog/'],
] as const;

export const features = {
  eyebrow: 'Что входит',
  title: 'Оформление, после которого пишут',
  accent: 'после которого пишут', // part of the title shown in the red gradient
  text: 'Делаем дизайн группы и оформление сообщества ВКонтакте так, чтобы гость за пару секунд понял, чем вы заняты, и знал, куда нажать дальше.',
  items: [
    { icon: 'eye', color: '#ff2d55', title: 'Обложка', text: 'Для компьютера и телефона, без обрезанных надписей.' },
    { icon: 'circle', color: '#3b82f6', title: 'Аватарка', text: 'Узнаётся в ленте, комментариях и поиске.' },
    { icon: 'chats', color: '#a3e635', title: 'Меню', text: 'Кнопки, которые ведут к услугам, ценам и записи.' },
    { icon: 'palette', color: '#a855f7', title: 'Единый стиль', text: 'Цвета и шрифты под ваш бренд и аудиторию.' },
    { icon: 'pen', color: '#22d3ee', title: 'Посты и виджеты', text: 'Шаблоны постов, обложки товаров и виджетов.' },
    { icon: 'file', color: '#fb7a1c', title: 'Готовые файлы', text: 'В размерах ВК, поможем всё загрузить.' },
  ],
};

// Portfolio: images live in public/works (generated from the originals).
export const works = {
  eyebrow: 'Портфолио',
  title: 'Примеры оформления групп ВК',
  accent: 'групп ВК', // part of the title shown in the blue gradient, on its own line
  // the device mock on the blue promo card: 'vk' = phone with a VK community page (src/components/showcase)
  showcase: 'grid',
  // portfolio tile shape: 'circle' for avatars, 'square' for layouts and covers
  shape: 'square',
  // hero capsule: 'covers' = covers from works.groups take turns; omit for round avatars
  capsule: 'covers',
  // how many works are shown before «Показать все работы»; omit to show all
  initial: 8,
  text: 'Нажмите на любую работу и представьте на её месте свою группу. Оформим так же ярко под вашу тему.',
  items: [
    { file: 'apgreyd-istoriy', name: 'Апгрейд историй' },
    { file: 'graff-street', name: 'Graff Street' },
    { file: 'barbershop', name: 'Мужской барбершоп' },
    { file: 'printy', name: 'Принты' },
    { file: 'fast', name: 'Федерация «Фаст»' },
    { file: 'khudyakov', name: 'Семён Худяков' },
    { file: 'oskar-markov', name: 'Оскар Марков' },
    { file: 'target-boty', name: 'Таргет и чат-боты' },
    { file: 'dvizh', name: 'Движ' },
    { file: 'narashchivanie', name: 'Наращивание ресниц' },
    { file: 'buhgalter', name: 'Бухгалтер онлайн-школ' },
    { file: 'cult-sneaker', name: 'Cult Sneaker' },
    { file: 'vypusknye-albomy', name: 'Выпускные альбомы' },
    { file: 'tsifrovoy-dom', name: 'Цифровой дом' },
    { file: 'ekspert', name: 'Эксперт' },
    { file: 'bang-media', name: 'Bang Media' },
    { file: 'vydelyu-biznes', name: 'Выделю ваш бизнес' },
    { file: 'istoriya-uspekha', name: 'История успеха' },
    { file: 'nicma', name: 'Nicma' },
    { file: 'minoro', name: 'Minoro Prod' },
    { file: 'tochka-pk', name: 'Точка ПК' },
    { file: 'metod-effekto', name: 'Метод Эффекто' },
    { file: 'elena-tikhonova', name: 'Елена Тихонова' },
    { file: 'upakovka-gl', name: 'Брендированная упаковка' },
    { file: 'andrey-dikey', name: 'Андрей Дикей' },
    { file: 'nemafia', name: 'Nemafia' },
    { file: 'street-feat', name: 'Street Feat' },
    { file: 'trek-trend', name: 'Trek & Trend' },
    { file: 'tm-design', name: 'TM Design' },
    { file: 'stilist', name: 'Стилист по волосам' },
    { file: 'minoro-covers', name: 'Minoro — обложки' },
    { file: 'shashlyk', name: 'Доставка шашлыка' },
    { file: 'voiny-dukha', name: 'Воины духа' },
    { file: 'olesya-ivanova', name: 'Олеся Иванова' },
    { file: 'sergey-didenko', name: 'Сергей Диденко' },
    { file: 'black-art', name: 'Black Art Tattoo' },
    { file: 'masterskaya-molodosti', name: 'Мастерская молодости' },
    { file: 'black-price', name: 'Black Price' },
    { file: 'nays-devays', name: 'Найс Девайс' },
    { file: 'andrey-bakhchev', name: 'Андрей Бахчев' },
    { file: 'epltreyd', name: 'Эплтрейд' },
  ],
  // VK page mock: covers from public/covers switch one after another
  groups: [
    { cover: 'cult-sneaker', name: 'Cult Sneaker', about: 'Магазин кроссовок в Санкт-Петербурге', color: '#ff7a1a' },
    { cover: 'dvizh', name: 'Движ Владивосток', about: 'Городские новости и события', color: '#2f6bff' },
    { cover: 'bang-media', name: 'Bang Media', about: 'Продвижение артистов', color: '#e11d2e' },
    { cover: 'tsifrovoy-dom', name: 'Цифровой дом', about: 'Магазин техники', color: '#ff3b30' },
    { cover: 'sergey-didenko', name: 'Сергей Диденко', about: 'Маркетолог', color: '#c99a3c' },
    { cover: 'voiny-dukha', name: 'Воины духа', about: 'Клуб единоборств', color: '#3b82f6' },
  ],
};

// "About me" section (user's name as given 2026-12-12).
export const about = {
  eyebrow: 'Обо мне',
  name: 'Vlad Filipov',
  fullName: 'Влад Филипов', // author of the articles
  photoAlt: 'Влад Филипов — дизайнер оформления групп ВКонтакте',
  tagline: 'Привет, я Влад, дизайнер с 7-летним опытом.',
  story: [
    'Никаких готовых шаблонов: каждую группу оформляю с нуля под ваш бизнес и ваших клиентов.',
    'Проверяю, как всё выглядит на телефоне и компьютере, чтобы надписи не обрезались, а меню вело к заявке.',
    '1–3 дня и правки, пока не скажете «вау».',
  ],
};

export const steps = {
  eyebrow: 'Этапы',
  title: 'Оформление за 4 простых шага',
  items: [
    { title: 'Пишете в Telegram', text: 'Расскажите, чем занимаетесь, пришлите ссылку на группу и пару примеров, которые нравятся.' },
    { title: 'Идея', text: 'Предложим стиль и структуру меню и согласуем их до начала работы.' },
    { title: 'Дизайн', text: 'Рисуем обложку, аватарку и меню и проверяем, как они смотрятся на телефоне и компьютере.' },
    { title: 'Готовые файлы', text: 'Присылаем файлы в размерах ВК и подсказываем, как их загрузить.' },
  ],
};

export const faq = {
  eyebrow: 'Вопросы',
  title: 'Частые вопросы',
  items: [
    { q: 'Сколько стоит оформление группы ВК?', a: 'От 2500 ₽. Цена зависит от состава: только обложка и аватарка или полная упаковка с меню, виджетами и шаблонами постов. Напишите в Telegram, что нужно, и мы назовём точную стоимость до начала работы.' },
    { q: 'Сколько времени занимает работа?', a: 'Обычно 1–3 дня с момента, когда согласовали идею. Обложку с аватаркой делаем быстрее, полную упаковку с меню ближе к трём дням.' },
    { q: 'Что входит в оформление?', a: 'Обложка для компьютера и мобильная обложка, аватарка и меню сообщества. По желанию добавим виджеты, обложки товаров и шаблоны постов, чтобы вся группа была в одном стиле.' },
    { q: 'Будет ли оформление хорошо смотреться на телефоне?', a: 'Да. Большинство гостей заходят в группу с телефона, поэтому важное держим в безопасной зоне обложки и проверяем макет на экране телефона и компьютера.' },
    { q: 'Не знаю, какой стиль нужен. Поможете?', a: 'Да, это наша работа. Посмотрим на вашу тему, конкурентов и аудиторию, предложим стиль и цвета, а дизайн начнём только после того, как идея вам понравится.' },
    { q: 'Можно оформить личную страницу, а не группу?', a: 'Да. Оформим и личную страницу эксперта: обложку профиля, аватарку и закреплённые материалы в одном стиле.' },
    { q: 'Что нужно прислать для заказа?', a: 'Ссылку на группу, логотип при наличии, фото товаров или работ и пару примеров, которые нравятся. Если примеров нет, подберём направление сами.' },
    { q: 'Можно ли внести правки?', a: 'Да. Направление согласуем ещё на этапе идеи, а после отрисовки поправим детали, чтобы оформление подошло группе.' },
    { q: 'Вы загрузите оформление в группу сами?', a: 'Отдаём готовые файлы в нужных размерах и подсказываем, куда что загрузить. Если не получится, поможем в переписке.' },
  ],
};

export const footer = {
  bigText: brand.name,
  caption: '{ НАПИСАТЬ В TELEGRAM }',
  ctaTitle: 'Готовы обновить свою группу?',
  ctaText: 'Напишите в Telegram, чем вы занимаетесь. Предложим идею оформления и назовём цену.',
};

// Client reviews: two rows that drift in opposite directions. {e:name} in a text is replaced by an Apple emoji picture
export const reviews = {
  title: 'Что говорят',
  accent: 'владельцы групп',
  items: [
    { photo: 'aleksandr', name: 'Андрей П.', role: 'Владелец «Garage Detailing»', text: 'Группу не обновляли года три наверное. Решили перед запуском рекламы нормально всё оформить. По дизайну особо пожеланий не было, просто отправил фотки машин и логотип. Мне нравится что получилось.' },
    { photo: 'ekaterina', name: 'Мария К.', role: 'Основатель «Bloom Nails»', text: 'Ой, наконец-то у меня красивая группа)) Очень нравится сочетание цветов. На телефоне даже лучше смотрится, чем на компьютере. Спасибо большое!' },
    { photo: 'dmitriy', name: 'Сергей В.', role: 'Админ «Рыбалка без границ»', text: 'Заказывал обложку и аватарку. По первому варианту были небольшие замечания, но всё исправили. В целом остался доволен, буду обращаться ещё.' },
    { photo: 'alina', name: 'Ольга М.', role: 'Владелица «Мята»', text: 'Увидела работы в портфолио, понравилось несколько оформлений. Попросила сделать что-то похожее, только под мой магазин. Отдельно понравилось меню, очень аккуратно всё сделали.' },
    { photo: 'maksim', name: 'Алексей Н.', role: 'Основатель «СтройДом»', text: 'Не особо разбираюсь во всём этом дизайне, поэтому полностью доверился специалисту. Нужно было просто чтобы группа выглядела нормально и было понятно, чем мы занимаемся. Результат устроил.' },
    { photo: 'yulia', name: 'Дарья С.', role: 'Админ «Твой баланс»', text: 'Сначала хотела вообще в других цветах оформление, но дизайнер предложил свой вариант и он оказался гораздо симпатичнее. Хорошо, что прислушалась)' },
    { photo: 'artem', name: 'Никита Р.', role: 'Владелец «Pixel Store»', text: 'Неплохо получилось. Самое главное что не пришлось по сто раз объяснять одно и то же. Отправил тз, обсудили пару моментов и всё. По срокам тоже без вопросов.' },
    { photo: 'viktoria', name: 'Елена Б.', role: 'Основатель «Линия красоты»', text: 'Девочки уже оценили новое оформление группы {e:smiling-face-with-smiling-eyes_1f60a} Я сама раньше всё делала в бесплатных редакторах, конечно разница очень заметна. Спасибо вам!' },
    { photo: 'ilya', name: 'Роман Д.', role: 'Админ «Футбол рядом»', text: 'Хотелось обновить группу, но при этом оставить узнаваемые цвета и старый логотип. С задачей справились. Ничего лишнего, всё как просил.' },
    { photo: 'anna', name: 'Кристина Л.', role: 'Владелица «Тепло дома»', text: 'Долго выбирала кому заказать оформление, везде примерно одни и те же работы. Здесь понравился стиль. Немного поменяли шрифт после согласования и на этом всё. Очень довольна, уже всё загрузила в группу {e:white-heart_1f90d}' },
  ],
};
