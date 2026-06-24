// ========================================
// 1. ДАННЫЕ
// ========================================

let characters = [];
let selectedAvatar = '🧙';

// ========================================
// 2. DOM ЭЛЕМЕНТЫ
// ========================================

const charName = document.getElementById('charName');
const charRace = document.getElementById('charRace');
const charClass = document.getElementById('charClass');
const statStr = document.getElementById('statStr');
const statDex = document.getElementById('statDex');
const statInt = document.getElementById('statInt');
const statWis = document.getElementById('statWis');
const statCon = document.getElementById('statCon');
const statCha = document.getElementById('statCha');
const selectedAvatarInput = document.getElementById('selectedAvatar');
const createBtn = document.getElementById('createBtn');
const charactersContainer = document.getElementById('charactersContainer');

const avatarOptions = document.querySelectorAll('.avatar-option');

// ========================================
// 3. LOCALSTORAGE
// ========================================

function loadCharacters() {
    try {
        const saved = localStorage.getItem('characters');
        if (saved) {
            characters = JSON.parse(saved);
            return true;
        }
    } catch (error) {
        console.error('Ошибка загрузки:', error);
        return false;
    }
    return false;
}

function saveCharacters() {
    try {
        localStorage.setItem('characters', JSON.stringify(characters));
    } catch (error) {
        console.error('Ошибка сохранения:', error);
    }
}

// ========================================
// 4. ОБРАБОТКА ОШИБОК (try, catch, finally, throw)
// ========================================

function validateCharacter(name, stats) {
    // Проверка имени
    if (!name || name.trim().length < 2) {
        throw new Error('Имя должно содержать минимум 2 символа!');
    }
    
    if (name.length > 30) {
        throw new Error('Имя не должно превышать 30 символов!');
    }
    
    // Проверка характеристик
    const statNames = ['Сила', 'Ловкость', 'Интеллект', 'Мудрость', 'Телосложение', 'Харизма'];
    const statValues = Object.values(stats);
    
    for (let i = 0; i < statValues.length; i++) {
        const val = statValues[i];
        if (isNaN(val) || val < 1 || val > 20) {
            throw new Error(`Характеристика "${statNames[i]}" должна быть от 1 до 20!`);
        }
    }
    
    // Проверка на дубликат имени
    const isDuplicate = characters.some(c => 
        c.name.toLowerCase() === name.trim().toLowerCase()
    );
    
    if (isDuplicate) {
        throw new Error(`Персонаж с именем "${name.trim()}" уже существует!`);
    }
    
    return true;
}

function createCharacter() {
    try {
        // Собираем данные
        const name = charName.value.trim();
        const race = charRace.value;
        const charClassValue = charClass.value;
        const avatar = selectedAvatar;
        
        const stats = {
            strength: parseInt(statStr.value) || 10,
            dexterity: parseInt(statDex.value) || 10,
            intelligence: parseInt(statInt.value) || 10,
            wisdom: parseInt(statWis.value) || 10,
            constitution: parseInt(statCon.value) || 10,
            charisma: parseInt(statCha.value) || 10
        };
        
        // Валидация (может выбросить ошибку)
        validateCharacter(name, stats);
        
        // Создаём персонажа
        const character = {
            id: Date.now().toString(),
            name: name,
            race: race,
            class: charClassValue,
            avatar: avatar,
            stats: stats,
            createdAt: new Date().toISOString()
        };
        
        characters.push(character);
        saveCharacters();
        renderCharacters();
        clearForm();
        
        console.log(`✅ Создан персонаж: ${name}`);
        
    } catch (error) {
        // Обработка ошибки
        console.error('❌ Ошибка:', error.message);
        alert('❌ ' + error.message);
    } finally {
        // Выполняется всегда (после try или catch)
        console.log('📊 Всего персонажей:', characters.length);
    }
}

// ========================================
// 5. ФУНКЦИЯ С ПРИМЕРОМ try/catch/finally
// ========================================

function loadDataSafely() {
    try {
        // Пытаемся загрузить данные
        const data = localStorage.getItem('characters');
        if (data) {
            characters = JSON.parse(data);
            console.log('✅ Данные загружены');
        }
    } catch (error) {
        // Если ошибка - используем пустой массив
        console.error('❌ Ошибка загрузки:', error);
        characters = [];
    } finally {
        // Всегда обновляем интерфейс
        renderCharacters();
        console.log('📊 Интерфейс обновлён');
    }
}

// ========================================
// 6. РЕНДЕРИНГ
// ========================================

function renderCharacters() {
    if (characters.length === 0) {
        charactersContainer.innerHTML = `
            <div class="empty-message">
                <span class="emoji">🎭</span>
                <p>Нет персонажей</p>
                <small style="color:#a7a9be;">Создайте своего первого героя!</small>
            </div>
        `;
        return;
    }

    charactersContainer.innerHTML = characters.map((char, index) => {
        const stats = char.stats;
        return `
            <div class="character-card">
                <button class="card-delete" onclick="deleteCharacter(${index})">✕</button>
                <span class="card-avatar">${char.avatar}</span>
                <div class="card-name">${escapeHtml(char.name)}</div>
                <div class="card-race-class">${char.race} • ${char.class}</div>
                <div class="card-stats">
                    <span>💪 <strong>${stats.strength || 10}</strong></span>
                    <span>🏃 <strong>${stats.dexterity || 10}</strong></span>
                    <span>🧠 <strong>${stats.intelligence || 10}</strong></span>
                    <span>🕯️ <strong>${stats.wisdom || 10}</strong></span>
                    <span>🛡️ <strong>${stats.constitution || 10}</strong></span>
                    <span>💫 <strong>${stats.charisma || 10}</strong></span>
                </div>
            </div>
        `;
    }).join('');
}

// ========================================
// 7. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ========================================

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function clearForm() {
    charName.value = '';
    statStr.value = 10;
    statDex.value = 10;
    statInt.value = 10;
    statWis.value = 10;
    statCon.value = 10;
    statCha.value = 10;
    charName.focus();
}

function deleteCharacter(index) {
    try {
        const name = characters[index].name;
        if (!confirm(`Удалить персонажа "${name}"?`)) return;
        
        characters.splice(index, 1);
        saveCharacters();
        renderCharacters();
        
        console.log(`🗑️ Удалён персонаж: ${name}`);
    } catch (error) {
        console.error('❌ Ошибка удаления:', error);
        alert('Не удалось удалить персонажа');
    }
}

// ========================================
// 8. ВЫБОР АВАТАРА
// ========================================

avatarOptions.forEach(option => {
    option.addEventListener('click', function() {
        // Убираем активный класс у всех
        avatarOptions.forEach(opt => opt.classList.remove('active'));
        // Добавляем активный класс выбранному
        this.classList.add('active');
        // Сохраняем выбранный аватар
        selectedAvatar = this.dataset.avatar;
        selectedAvatarInput.value = selectedAvatar;
    });
});

// ========================================
// 9. ИНИЦИАЛИЗАЦИЯ
// ========================================

function init() {
    console.log('🎮 Генератор персонажей');
    
    // Загружаем данные с обработкой ошибок
    try {
        const hasSaved = loadCharacters();
        if (hasSaved) {
            console.log(`📂 Загружено персонажей: ${characters.length}`);
        } else {
            console.log('🆕 Нет сохранённых персонажей');
        }
    } catch (error) {
        console.error('❌ Ошибка инициализации:', error);
        characters = [];
    }
    
    renderCharacters();
    
    // Выбираем первый аватар по умолчанию
    if (avatarOptions.length > 0) {
        avatarOptions[0].classList.add('active');
    }

    // ===== ОБРАБОТЧИКИ =====
    createBtn.addEventListener('click', createCharacter);
    
    // Enter в поле имени → переход к следующему полю
    charName.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            charRace.focus();
        }
    });
    
    // Enter в любом поле → создание персонажа
    document.querySelectorAll('input, select').forEach(el => {
        el.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && e.target !== charName) {
                e.preventDefault();
                createCharacter();
            }
        });
    });

    console.log('✅ Генератор персонажей готов!');
}

// ========================================
// 10. ЗАПУСК
// ========================================

document.addEventListener('DOMContentLoaded', init);