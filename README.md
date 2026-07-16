# Bibliary / Книжный сайт

Select Language / Выберите язык:
- [English](#english)
- [Русский](#русский)

---

<a name="english"></a>
## English

**Bibliary** is a modern, premium, and responsive book catalog web application. It allows users to browse books, search and filter the catalog, add books to their favorites, and leave detailed reviews and ratings.

### 🚀 Features

- **User Authentication**: Secure registration and login functionality using JWT and bcrypt.
- **Book Catalog**: A responsive catalog grid with dynamic client-side filtering and real-time search.
- **Detailed Reviews**: Users can rate books on a scale and write text reviews.
- **Favorites System**: Quick save/remove books to/from a personal favorites list.
- **Interactive UI**: Elegant micro-interactions, responsive navigation, and "Scroll to Top" button.

### 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 18)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database**: SQLite (managed with [Prisma ORM](https://www.prisma.io/))
- **Language**: TypeScript

### ⚙️ Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Setup:**
   Create a `.env` file in the root directory (refer to `.env.local` if present) and configure your database URL:
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your_secret_key"
   ```

3. **Prisma Setup:**
   Generate the Prisma Client and push the schema to SQLite:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

<a name="русский"></a>
## Русский

**Bibliary** — это современное и удобное веб-приложение для ведения каталога книг. Пользователи могут просматривать книги, искать и фильтровать каталог, добавлять понравившиеся книги в избранное, а также оставлять подробные отзывы и оценки.

### 🚀 Возможности

- **Авторизация пользователей**: Безопасная регистрация и вход в систему с использованием JWT и bcrypt.
- **Каталог книг**: Адаптивная сетка книг с динамической фильтрацией на клиенте и поиском в реальном времени.
- **Подробные отзывы**: Возможность ставить оценки книгам и писать текстовые рецензии.
- **Список избранного**: Быстрое добавление книг в личную коллекцию и удаление из неё.
- **Интерактивный интерфейс**: Элегантные анимации, отзывчивая навигация и кнопка возврата к началу страницы.

### 🛠️ Технологический стек

- **Фреймворк**: [Next.js](https://nextjs.org/) (App Router, React 18)
- **Стилизация**: [Tailwind CSS](https://tailwindcss.com/)
- **База данных**: SQLite (управление через [Prisma ORM](https://www.prisma.io/))
- **Язык**: TypeScript

### ⚙️ Инструкция по запуску

1. **Установите зависимости:**
   ```bash
   npm install
   ```

2. **Настройка окружения:**
   Создайте файл `.env` в корневой директории и добавьте туда переменные (или скопируйте из `.env.local`):
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="ваш_секретный_ключ"
   ```

3. **Настройка Prisma:**
   Сгенерируйте клиент Prisma и примените схему к SQLite:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Запуск сервера разработки:**
   ```bash
   npm run dev
   ```
   Откройте [http://localhost:3000](http://localhost:3000) в браузере.
