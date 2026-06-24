# Краткий ответ на задания

---

## 1️⃣ СПОСОБЫ ПОДКЛЮЧЕНИЯ СТИЛЕЙ

### 📌 **Сравнение трёх способов**

| Способ | Пример | Приоритет | Когда использовать |
|--------|--------|-----------|-------------------|
| **Внешний** | `<link rel="stylesheet" href="style.css">` | Низкий | Большие проекты, переиспользование |
| **Внутренний** | `<style>...</style>` в `<head>` | Средний | Уникальные страницы |
| **Встроенный** | `style="color: red;"` | Высокий | Быстрые правки, динамические стили |

---

### 📌 **1. Внешний стиль (рекомендуется)**

```html
<!-- В HTML -->
<head>
    <link rel="stylesheet" href="style.css">
</head>
```

```css
/* style.css */
body { font-family: Arial; }
.btn { background: blue; }
```

**Преимущества:**
- ✅ Переиспользование на всех страницах
- ✅ Кешируется браузером
- ✅ Чистый HTML
- ✅ Лёгкое обновление

**Когда использовать:**
- Большие проекты
- Несколько страниц с общим дизайном
- Командная разработка

---

### 📌 **2. Внутренний стиль**

```html
<head>
    <style>
        body { font-family: Arial; }
        .btn { background: blue; }
    </style>
</head>
```

**Преимущества:**
- ✅ Всё в одном файле
- ✅ Нет лишних запросов
- ✅ Для уникальных страниц

**Когда использовать:**
- Одностраничные сайты
- Уникальные страницы
- Быстрые прототипы

---

### 📌 **3. Встроенный стиль**

```html
<div style="color: red; font-size: 16px;">Текст</div>
```

**Преимущества:**
- ✅ Самый высокий приоритет
- ✅ Быстрые правки
- ✅ Динамические стили через JS

**Когда использовать:**
- Срочные правки
- Динамическое изменение через JS
- Для тестирования

---

### 📌 **Приоритет в CSS**

```
Встроенный стиль (style="...")      ← Самый высокий
    ↓
ID (#id)
    ↓
Класс (.class)
    ↓
Тег (div)
    ↓
Внешний/Внутренний стиль            ← Низкий приоритет
```

```html
<!-- Внешний: .btn { color: blue; } -->
<!-- Внутренний: .btn { color: green; } -->
<!-- Встроенный: style="color: red;" → ПОБЕЖДАЕТ -->
<button class="btn" style="color: red;">Кнопка</button>
```

---

## 2️⃣ ОБРАБОТКА ОШИБОК: try, catch, finally, throw

### 📌 **try / catch**

```javascript
try {
    // Код, который может вызвать ошибку
    const data = JSON.parse('{ invalid }');
} catch (error) {
    // Выполняется, если была ошибка
    console.error('Ошибка:', error.message);
}
```

---

### 📌 **finally**

```javascript
try {
    // Пытаемся выполнить код
    const data = JSON.parse('{"name":"Иван"}');
} catch (error) {
    // Если ошибка
    console.error('Ошибка:', error.message);
} finally {
    // Выполняется ВСЕГДА (после try или catch)
    console.log('Завершено');
}
```

---

### 📌 **throw**

```javascript
function validateAge(age) {
    if (age < 0) {
        throw new Error('Возраст не может быть отрицательным!');
    }
    if (age > 150) {
        throw new Error('Слишком большой возраст!');
    }
    return true;
}

try {
    validateAge(-5);
} catch (error) {
    console.error(error.message); // 'Возраст не может быть отрицательным!'
}
```

---

### 📌 **Синтаксис**

```javascript
try {
    // Пытаемся выполнить код
} catch (error) {
    // Обрабатываем ошибку
    // error.message - текст ошибки
    // error.name - имя ошибки
} finally {
    // Выполняется всегда
}
```

---

### 📌 **Примеры в проекте**

```javascript
// 1. Создание с валидацией
function createCharacter() {
    try {
        validateCharacter(name, stats);
        characters.push(character);
        saveCharacters();
    } catch (error) {
        alert('❌ ' + error.message);
    } finally {
        console.log('Всего персонажей:', characters.length);
    }
}

// 2. Валидация с throw
function validateCharacter(name, stats) {
    if (!name || name.length < 2) {
        throw new Error('Имя должно содержать минимум 2 символа!');
    }
    return true;
}

// 3. Загрузка с обработкой ошибок
function loadDataSafely() {
    try {
        const data = localStorage.getItem('characters');
        if (data) characters = JSON.parse(data);
    } catch (error) {
        console.error('Ошибка:', error);
        characters = [];
    } finally {
        renderCharacters();
    }
}
```

---

## 🎯 Шпаргалка

### Стили

| Способ | Приоритет | Когда использовать |
|--------|-----------|-------------------|
| Внешний | Низкий | Большие проекты |
| Внутренний | Средний | Уникальные страницы |
| Встроенный | Высокий | Быстрые правки |

### Обработка ошибок

```javascript
try {
    // Код с ошибкой
} catch (error) {
    // Обработка ошибки
    console.error(error.message);
} finally {
    // Всегда выполняется
}
```

### throw

```javascript
throw new Error('Сообщение об ошибке');
```