# Show Up: Evolve (loandepot-app)

Учебное веб-приложение по макету [Figma](https://www.figma.com/design/bmHwagvWgxG2hRF5TN7qZJJG/loandepot): лендинг образовательной программы для retail loan officers и отдельные страницы модулей. Контент (названия, описания, теги, видео, PDF) пока плейсхолдер и лежит в `db.json`. Позже его заменят реальными данными, не меняя схему API.

Проект **не закончен**. Ниже — крепкая база, на которую дальше ложатся правки: общий каркас, маршруты, мок REST API, герой, слайдер модулей и страница одного модуля. Секции Explore, Join, How are you и Schedule, формы и часть интерактива из `docs/Task.md` ещё впереди. Поведение продукта — в `docs/Task.md`, иерархия UI — в `docs/CONTRIBUTING.md`.

## Что уже происходит в приложении

Два экрана.

**Главная (`/`)**

- Шапка и блок «Show Up: Evolve». Текст и ссылка на видео приходят с `GET /heroSection`.
- Кнопка play открывает модалку с видео (`react-player`). Закрытие — крестик или Escape.
- Нижний слайдер берёт модули с `GET /modules`. У активной карточки видны заголовок, описание и стрелка. Клик по карточке ведёт на `/modules/:index`.
- Следом на том же экране (десктоп: секции на всю высоту, прокрутка со snap) стоит секция The Difference. Это вёрстка: карточки «Click to show» ещё не раскрываются и не переключают блок в видео.

**Модуль (`/modules/:modulesId`)**

- `/modules` сразу перенаправляет на `/modules/1`.
- Страница запрашивает `GET /modules/module-<номер>` и список всех модулей.
- Пока данные грузятся — лоадер. Ошибка сети — сообщение с повтором. Несуществующий номер (404) — возврат на `/modules/1`.
- На странице: фон, бейджи из `tags`, описание, пара видео Show up / Evolve, блок PDF и нижняя навигация Prev / Next.
- Второе видео закрыто, пока первое не досмотрено примерно до 80%. Факт просмотра пишется в `localStorage` по `id` модуля и сохраняется между визитами.
- «Download PDF» скачивает файл из `public/files` по `pdfUrl` из базы.

Кнопки бронирования («Get free access», «Schedule an appointment», девять точек, «How are you showing up?», «Share this module») и стрелка сайдбара пока без перехода на внешний сервис. Логотип и стрелка в сайдбаре принимают обработчики, страницы их ещё не передают.

## Как запустить

Нужен **Node.js 22.12 или новее** (на этой машине разработка шла на **22.15.0**). `json-server` 1.x меньше не стартует. npm — **10.9.2**, Git — **2.49.0**.

```bash
npm install
npm run dev
```

`npm install` один раз ставит зависимости и **сам** вешает git-хуки (скрипт `prepare` → Husky).

`npm run dev` — единственная команда для обычной работы. Она через `concurrently` поднимает оба процесса и гасит оба, если один из них упал (`-k`):

| Процесс  | Команда внутри                      | Адрес                                          | Что делает само                                                                 |
| -------- | ----------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------- |
| Фронтенд | `npm run dev:vite` → Vite           | [http://localhost:5173](http://localhost:5173) | HMR: правка JSX/CSS подхватывается без ручного перезапуска                      |
| Мок API  | `npm run dev:backend` → json-server | [http://localhost:3000](http://localhost:3000) | Следит за `db.json` и перечитывает файл при сохранении. Флаг `--watch` не нужен |

Фронтенд ходит на API по жёсткому адресу `http://localhost:3000` (`src/store/services/api.js`). Оба процесса должны быть живы, иначе герой и модули покажут ошибку загрузки.

Полезные адреса API после старта:

- [http://localhost:3000/modules](http://localhost:3000/modules) — все модули
- [http://localhost:3000/modules/module-1](http://localhost:3000/modules/module-1) — один модуль (`id` в базе — `module-1` … `module-8`)
- [http://localhost:3000/heroSection](http://localhost:3000/heroSection) — тексты и видео героя

Чтобы поменять тексты, теги, ссылки на видео или PDF, правьте `db.json` при запущенном `npm run dev`. Сервер подхватит файл сам. Вкладку приложения обновите: RTK Query держит ответ в кэше до перезагрузки страницы.

Отдельно, если нужен только один процесс:

```bash
npm run dev:vite      # только интерфейс, порт 5173
npm run dev:backend   # только API, порт 3000
```

Сборка и проверка линтера вручную:

```bash
npm run lint          # oxlint, без правок
npm run lint:fix      # oxlint --fix
npm run build         # статика в dist/
npm run preview       # просмотр сборки (API всё равно нужен отдельно: npm run dev:backend)
```

## Что запускается само

Вручную вызываются только `npm install` и `npm run dev` (или узкие скрипты из таблицы ниже). Дальше срабатывает само:

1. **Husky при установке.** `npm install` / `npm ci` выполняет `prepare` и регистрирует хуки из `.husky/`.
2. **Проверка перед коммитом.** `git commit` запускает `.husky/pre-commit` → `lint-staged`:
   - `*.js`, `*.jsx` — `oxlint --fix`, затем Prettier;
   - `*.css`, `*.json`, `*.md` — Prettier.
     Коммит с ошибкой линта не проходит. Обход хуков в этом репозитории не используется.
3. **Пара серверов одной командой.** `npm run dev` стартует Vite и json-server вместе.
4. **Горячая перезагрузка интерфейса** — штатный HMR Vite.
5. **Перечитывание базы** — json-server 1 следит за `db.json` через chokidar, пока `NODE_ENV` не равен `production`.

## Скрипты

| Скрипт                | Назначение                                          |
| --------------------- | --------------------------------------------------- |
| `npm run dev`         | Vite + json-server. Основной способ работы          |
| `npm run dev:vite`    | Только фронтенд                                     |
| `npm run dev:backend` | Только мок API                                      |
| `npm run build`       | Продакшен-сборка Vite                               |
| `npm run preview`     | Раздача `dist/`                                     |
| `npm run lint`        | Oxlint                                              |
| `npm run lint:fix`    | Oxlint с автоисправлением                           |
| `prepare`             | Ставит Husky. npm вызывает сам, руками не запускать |

## Стек и версии

Диапазоны в `package.json` — с `^`. Ниже версии, которые реально стоят в `package-lock.json` и на которых собирался проект.

Среда:

| Инструмент | Версия                                               |
| ---------- | ---------------------------------------------------- |
| Node.js    | 22.15.0 (минимум для полного `npm run dev`: 22.12.0) |
| npm        | 10.9.2                                               |
| Git        | 2.49.0                                               |

Приложение:

| Пакет               | Версия |
| ------------------- | ------ |
| react               | 19.2.8 |
| react-dom           | 19.2.8 |
| react-router-dom    | 7.18.2 |
| @reduxjs/toolkit    | 2.12.0 |
| react-redux         | 9.3.0  |
| react-player        | 3.4.0  |
| react-hook-form     | 7.86.0 |
| @hookform/resolvers | 5.9.1  |
| zod                 | 4.4.3  |

Сборка и качество:

| Пакет                | Версия        |
| -------------------- | ------------- |
| vite                 | 8.2.2         |
| @vitejs/plugin-react | 6.1.0         |
| tailwindcss          | 4.3.3         |
| @tailwindcss/vite    | 4.3.3         |
| json-server          | 1.0.0-beta.15 |
| concurrently         | 10.0.5        |
| oxlint               | 1.79.0        |
| prettier             | 3.10.1        |
| husky                | 9.1.7         |
| lint-staged          | 16.4.0        |

React Hook Form, Zod и `@hookform/resolvers` уже в зависимостях под формы Join и Schedule. Экранов с этими формами в приложении ещё нет.

Цвета в JSX — только токены из `@theme` в `src/index.css` (`brand-purple`, `brand-green` и остальные из палитры). Десктопные секции главной занимают высоту экрана. Отдельного мобильного макета нет: на узкой ширине блоки идут столбиком.

## Где что лежит

```
db.json                         мок-данные: heroSection и modules
public/files/module-*.pdf       файлы, на которые ссылается pdfUrl
src/main.jsx                    React, Redux Provider, BrowserRouter
src/App.jsx                     маршруты /, /modules, /modules/:modulesId
src/pages/                      HomePage, ModulesPage
src/components/layout/          AppShell, SideNav
src/components/home/            герой и The Difference
src/components/module/          страница модуля
src/components/ui/              лоадер, ошибка, видео-модалка
src/store/                      Redux store и RTK Query
src/hooks/useModal.js           открытие и закрытие модалки
docs/Task.md                    техническое задание
docs/CONTRIBUTING.md            иерархия UI и порядок работы над секциями
```

## Что ещё впереди

База рассчитана на следующие правки без смены стека:

- секции Explore, Join, How are you, Schedule на главной;
- раскрытие карточек The Difference и переход блока в видео;
- постраничное листание с логотипа и стрелки сайдбара;
- формы на React Hook Form + Zod;
- живые действия у кнопок бронирования и Share (сейчас это заглушки до внешнего сервиса);
- замена плейсхолдеров в `db.json` на боевые тексты, видео и PDF;
- цели Lighthouse из ТЗ: Performance ≥ 75, остальные категории ≥ 90.
