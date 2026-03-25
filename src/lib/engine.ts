export const simulateTyping = async (text: string, onUpdate: (partial: string) => void) => {
  const words = text.split('');
  let current = '';
  // Typist effect
  for (let i = 0; i < words.length; i += 3) {
    current += words.slice(i, i + 3).join('');
    onUpdate(current);
    await new Promise(r => setTimeout(r, 10)); // super fast typing
  }
};

const MOCKS: Record<string, string> = {
  calculator: "Вот реализация калькулятора с современным дизайном (HTML + TailwindCSS + JS):\n\n```html\n<!DOCTYPE html>\n<html lang=\"ru\">\n<head>\n  <meta charset=\"UTF-8\">\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-gray-900 flex items-center justify-center min-h-screen font-sans\">\n  <div class=\"bg-gray-800 p-6 rounded-2xl shadow-2xl w-80\">\n    <div id=\"display\" class=\"bg-gray-900 text-white text-right text-4xl p-4 rounded-xl mb-4 h-20 flex items-center justify-end overflow-hidden\">0</div>\n    <div class=\"grid grid-cols-4 gap-3\">\n      <button class=\"btn bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"clearDisplay()\">C</button>\n      <button class=\"btn bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('/')\">/</button>\n      <button class=\"btn bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('*')\">×</button>\n      <button class=\"btn bg-orange-500 hover:bg-orange-400 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('-')\">-</button>\n      \n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('7')\">7</button>\n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('8')\">8</button>\n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('9')\">9</button>\n      <button class=\"btn bg-orange-500 hover:bg-orange-400 text-white p-4 rounded-xl text-xl font-bold row-span-2\" onclick=\"append('+')\">+</button>\n      \n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('4')\">4</button>\n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('5')\">5</button>\n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('6')\">6</button>\n      \n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('1')\">1</button>\n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('2')\">2</button>\n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('3')\">3</button>\n      <button class=\"btn bg-orange-600 hover:bg-orange-500 text-white p-4 rounded-xl text-xl font-bold row-span-2\" onclick=\"calculate()\">=</button>\n      \n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold col-span-2\" onclick=\"append('0')\">0</button>\n      <button class=\"btn bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl text-xl font-bold\" onclick=\"append('.')\">.</button>\n    </div>\n  </div>\n\n  <script>\n    let current = '0';\n    const display = document.getElementById('display');\n    \n    function updateDisplay() {\n      display.innerText = current;\n    }\n    function append(val) {\n      if (current === '0' && val !== '.') current = val;\n      else current += val;\n      updateDisplay();\n    }\n    function clearDisplay() {\n      current = '0';\n      updateDisplay();\n    }\n    function calculate() {\n      try {\n        current = eval(current).toString();\n      } catch (e) {\n        current = 'Error';\n      }\n      updateDisplay();\n    }\n  </script>\n</body>\n</html>\n```\n\nЭтот код автоматически откроется в окне предпросмотра! Вы можете взаимодействовать с ним.",

  game: "Конечно, вот пример простой игры \"Змейка\" на Canvas.\n\n```html\n<!DOCTYPE html>\n<html lang=\"ru\">\n<head>\n  <style>\n    body { background: #222; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; font-family: sans-serif; }\n    canvas { background: #000; border: 4px solid #4ade80; box-shadow: 0 0 20px rgba(74, 222, 128, 0.4); border-radius: 8px; }\n    h1 { margin-bottom: 10px; }\n  </style>\n</head>\n<body>\n  <h1>Змейка (Используй стрелочки)</h1>\n  <canvas id=\"gameCanvas\" width=\"400\" height=\"400\"></canvas>\n  <script>\n    const canvas = document.getElementById(\"gameCanvas\");\n    const ctx = canvas.getContext(\"2d\");\n    const box = 20;\n    let snake = [];\n    snake[0] = { x: 9 * box, y: 10 * box };\n    let food = { x: Math.floor(Math.random()*19+1) * box, y: Math.floor(Math.random()*19+1) * box };\n    let score = 0;\n    let d;\n\n    document.addEventListener(\"keydown\", direction);\n    function direction(event) {\n      if (event.keyCode == 37 && d != \"RIGHT\") d = \"LEFT\";\n      else if (event.keyCode == 38 && d != \"DOWN\") d = \"UP\";\n      else if (event.keyCode == 39 && d != \"LEFT\") d = \"RIGHT\";\n      else if (event.keyCode == 40 && d != \"UP\") d = \"DOWN\";\n    }\n\n    function draw() {\n      ctx.clearRect(0, 0, canvas.width, canvas.height);\n      for (let i = 0; i < snake.length; i++) {\n        ctx.fillStyle = (i == 0) ? \"#4ade80\" : \"white\";\n        ctx.fillRect(snake[i].x, snake[i].y, box, box);\n        ctx.strokeStyle = \"black\";\n        ctx.strokeRect(snake[i].x, snake[i].y, box, box);\n      }\n      ctx.fillStyle = \"red\";\n      ctx.fillRect(food.x, food.y, box, box);\n\n      let snakeX = snake[0].x;\n      let snakeY = snake[0].y;\n\n      if (d == \"LEFT\") snakeX -= box;\n      if (d == \"UP\") snakeY -= box;\n      if (d == \"RIGHT\") snakeX += box;\n      if (d == \"DOWN\") snakeY += box;\n\n      if (snakeX == food.x && snakeY == food.y) {\n        score++;\n        food = { x: Math.floor(Math.random()*19+1) * box, y: Math.floor(Math.random()*19+1) * box };\n      } else {\n        snake.pop();\n      }\n\n      let newHead = { x: snakeX, y: snakeY };\n\n      if (snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height || collision(newHead, snake)) {\n        clearInterval(game);\n        ctx.fillStyle = \"white\";\n        ctx.font = \"30px Arial\";\n        ctx.fillText(\"Game Over\", 120, 200);\n      }\n      snake.unshift(newHead);\n    }\n\n    function collision(head, array) {\n      for (let i = 0; i < array.length; i++) {\n        if (head.x == array[i].x && head.y == array[i].y) return true;\n      }\n      return false;\n    }\n\n    let game = setInterval(draw, 100);\n  </script>\n</body>\n</html>\n```\n\nКод готов к выполнению.",

  site: "Вот отличный пример современного лендинга:\n\n```html\n<!DOCTYPE html>\n<html lang=\"ru\">\n<head>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-gray-50 font-sans antialiased text-gray-900\">\n  <nav class=\"p-6 flex justify-between items-center bg-white shadow-sm\">\n    <div class=\"font-bold text-2xl text-blue-600 tracking-tighter\">BebraSite</div>\n    <div class=\"space-x-4\">\n      <a href=\"#\" class=\"text-gray-600 hover:text-blue-600\">О нас</a>\n      <a href=\"#\" class=\"text-gray-600 hover:text-blue-600\">Цены</a>\n      <a href=\"#\" class=\"bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition\">Вход</a>\n    </div>\n  </nav>\n\n  <main class=\"max-w-4xl mx-auto mt-20 text-center px-4\">\n    <h1 class=\"text-5xl font-extrabold mb-6\">Создавайте будущее уже <span class=\"text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600\">сегодня</span></h1>\n    <p class=\"text-xl text-gray-500 mb-10\">Мы предоставляем лучшие инструменты для разработки с ИИ. Быстро, надежно и прямо в вашем браузере.</p>\n    <div class=\"flex justify-center gap-4\">\n      <button class=\"bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition\">Начать бесплатно</button>\n      <button class=\"bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition\">Документация</button>\n    </div>\n  </main>\n</body>\n</html>\n```\n\n"
};

export const generateResponse = async (prompt: string, model: string, fileData?: string, apiKey?: string): Promise<string> => {
  if (apiKey) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'system', content: 'You are a coding assistant.' }, { role: 'user', content: prompt + (fileData ? `\n\nFile:\n${fileData}` : '') }]
        })
      });
      const data = await res.json();
      if (data.choices && data.choices[0]) return data.choices[0].message.content;
    } catch (e) {
      console.error('API Error', e);
    }
  }

  const p = prompt.toLowerCase();
  if (p.includes('калькулятор') || p.includes('calc')) return MOCKS.calculator;
  if (p.includes('игр') || p.includes('game') || p.includes('змейк')) return MOCKS.game;
  if (p.includes('сайт') || p.includes('лендинг') || p.includes('landing') || p.includes('html')) return MOCKS.site;
  
  if (p.includes('ошибк') || p.includes('баг') || p.includes('bug') || p.includes('error')) {
    return "Я проанализировал ваш код/запрос. Ошибка, скорее всего, связана с неправильной инициализацией или отсутствием зависимости.\n\nВот как можно исправить этот баг (Debug Mode):\n\n```javascript\n// Исправленная версия:\nfunction fixBug() {\n  if (!data) return null; // Добавлена проверка на null\n  return data.map(item => ({\n    ...item,\n    id: crypto.randomUUID() // Надежная генерация ID\n  }));\n}\n```\n\nЕсли ошибка сохраняется, загрузите файл с логами (иконка 📎).";
  }

  if (p.includes('код') || p.includes('напиши')) {
    return "Вот пример кода, который решает вашу задачу:\n\n```html\n<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body { background: #f8fafc; font-family: sans-serif; }\n    .box { margin: 2rem auto; max-width: 400px; padding: 20px; border-radius: 8px; background: #3b82f6; color: white; text-align: center; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); }\n  </style>\n</head>\n<body>\n  <div class=\"box\">\n    <h2>Привет от bebraAI!</h2>\n    <p>Это сгенерированный код, который открылся в предпросмотре автоматически.</p>\n  </div>\n</body>\n</html>\n```\n\nВы можете изменить его и посмотреть результат в реальном времени!";
  }

  let text = "Я получил ваш запрос.";
  if (fileData) text += ` Я успешно прочитал прикрепленный файл (длина: ${fileData.length} символов).`;
  text += " Модель: " + model + " сгенерировала ответ. Если вам нужен сложный код или архитектура, просто попросите \"написать сайт\" или \"сделать калькулятор\" / \"игру\", и я сгенерирую полноценный проект с авто-предпросмотром!";
  return text;
};
