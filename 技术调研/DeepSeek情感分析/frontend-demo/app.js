/**
 * Copyright (c) 2025 甘智斌
 * 
 * Shadow-Time (流影时光) is licensed under Mulan PSL v2.
 * You can use this software according to the terms and conditions of the Mulan PSL v2.
 * You may obtain a copy of Mulan PSL v2 at:
 *         http://license.coscl.org.cn/MulanPSL2
 * 
 * THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
 * EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
 * MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
 * See the Mulan PSL v2 for more details.
 * 
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

const API_BASE = 'http://localhost:4002';

const form = document.getElementById('diary-form');
const timelineEl = document.getElementById('timeline');
const keywordEl = document.getElementById('keyword-cloud');
const associationsEl = document.getElementById('associations');
const themePreview = document.getElementById('theme-preview');
const themeName = document.getElementById('theme-name');
const themeDesc = document.getElementById('theme-desc');
const themePalette = document.getElementById('theme-palette');
const seedButton = document.getElementById('seed-demo');
const prefillButton = document.getElementById('prefill-demo');

let emotionChart;

const WEATHER_CODE_MAP = {
  晴: 'sunny',
  多云: 'cloudy',
  阴: 'overcast',
  雨: 'rainy'
};

const seedEntries = [
  {
    content: '2025.11.18 下午，带着开心的心情因为代码调通，空气都变轻快了～',
    timestamp: new Date().toISOString(),
    weather: { code: 'sunny', text: '晴', temperature: 22 },
    location: '西湖咖啡店',
    emotionHint: 'happy',
    tags: ['代码调通', '咖啡', '晴天']
  },
  {
    content: '晚上在工作室整理记忆图谱，虽然有点疲惫，但看到趋势慢慢变好还是很安心。',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    weather: { code: 'rainy', text: '雨', temperature: 16 },
    location: '家里工作室',
    emotionHint: 'tired',
    tags: ['整理', '趋势', '复盘']
  }
];

form.timestamp.value = new Date().toISOString().slice(0, 16);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = buildPayloadFromForm();

  try {
    await createDiary(payload);
    form.reset();
    form.timestamp.value = new Date().toISOString().slice(0, 16);
    await refreshUI();
  } catch (error) {
    alert(error.message);
  }
});



prefillButton.addEventListener('click', () => {
  form.content.value = '2025.11.18 下午，在咖啡店把 Shadow Time 的 Demo 调通，心情轻快。';
  form.timestamp.value = new Date().toISOString().slice(0, 16);
  form.emotion.value = 'happy';
  form['weather-text'].value = '晴';
  form.temperature.value = 18;
  form.location.value = '西湖咖啡店';
  form.tags.value = '代码调通,咖啡,晴天';
});

async function createDiary(payload) {
  const res = await fetch(`${API_BASE}/api/diaries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const message = await res.text();
    throw new Error(`提交失败：${res.status} ${message}`);
  }
}

async function refreshUI() {
  const [diaries, summary] = await Promise.all([fetchDiaries(), fetchSummary()]);
  renderTimeline(diaries);
  renderTheme(diaries.at(0));
  renderKeywords(summary.keywordCloud);
  renderAssociations(summary.associations);
  renderEmotionChart(summary.emotionDistribution);
}

async function fetchDiaries() {
  const res = await fetch(`${API_BASE}/api/diaries`);
  const data = await res.json();
  return data.data ?? [];
}

async function fetchSummary() {
  const res = await fetch(`${API_BASE}/api/analytics/summary`);
  const data = await res.json();
  return data.data ?? {
    emotionDistribution: { happy: 0, calm: 0, emo: 0, tired: 0, excited: 0 },
    keywordCloud: [],
    associations: { people: {}, places: {}, events: {} }
  };
}

function buildPayloadFromForm() {
  const content = document.getElementById('content').value;
  const timestamp = new Date(document.getElementById('timestamp').value).toISOString();
  const emotionHint = document.getElementById('emotion').value;
  const weatherText = document.getElementById('weather-text').value;
  const temperature = Number(document.getElementById('temperature').value);
  const location = document.getElementById('location').value;
  const tags = document
    .getElementById('tags')
    .value.split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  return {
    content,
    timestamp,
    weather: {
      code: WEATHER_CODE_MAP[weatherText] ?? 'custom',
      text: weatherText,
      temperature
    },
    location,
    emotionHint,
    tags
  };
}

function renderTimeline(diaries) {
  timelineEl.innerHTML = '';
  if (!diaries.length) {
    timelineEl.innerHTML =
      '<p class="empty">暂无记录。点击「一键填充示例数据」或提交上方表单。</p>';
    return;
  }

  diaries.forEach((entry) => {
    const card = document.createElement('article');
    card.className = 'timeline-card';
    card.innerHTML = `
      <div class="meta">
        <span>${new Date(entry.timestamp).toLocaleString()}</span>
        <span>${entry.location}</span>
        <span>情绪：${entry.emotionHint}</span>
        <span>${entry.weather.text} · ${entry.weather.temperature}℃</span>
      </div>
      <p class="content">${entry.content}</p>
      <p class="meta">情感：${entry.analysis.sentiment.label} (${entry.analysis.sentiment.score})</p>
      <div class="tags">${entry.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
    `;
    timelineEl.appendChild(card);
  });
}

function renderTheme(entry) {
  if (!themePreview || !themeName || !themeDesc || !themePalette) {
    return;
  }

  if (!entry) {
    themePreview.style.background = 'rgba(0,0,0,0.35)';
    themeName.textContent = '尚无数据';
    themeDesc.textContent = '记录一条日记即可触发自动主题。';
    themePalette.innerHTML = '';
    return;
  }

  themePreview.style.background = entry.theme.background.gradient;
  themeName.textContent = entry.theme.name;
  themeDesc.textContent = entry.theme.description;
  themePalette.innerHTML = '';
  Object.values(entry.theme.palette).forEach((color, idx) => {
    if (idx > 2) return;
    const swatch = document.createElement('span');
    swatch.style.background = color;
    themePalette.appendChild(swatch);
  });
}

function renderKeywords(keywords = []) {
  keywordEl.innerHTML = '';
  keywords.forEach((keyword) => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = `${keyword.text} · ${keyword.weight}`;
    keywordEl.appendChild(chip);
  });
}

function renderAssociations(associations) {
  associationsEl.innerHTML = '';
  Object.entries(associations).forEach(([key, group]) => {
    const block = document.createElement('div');
    block.innerHTML = `<strong>${key}</strong>: ${
      Object.keys(group).length ? '' : '暂无'
    }`;
    if (Object.keys(group).length) {
      const list = document.createElement('div');
      list.className = 'chip-group';
      Object.entries(group).forEach(([value, count]) => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = `${value} · ${count}`;
        list.appendChild(chip);
      });
      block.appendChild(list);
    }
    associationsEl.appendChild(block);
  });
}

function renderEmotionChart(distribution) {
  const ctx = document.getElementById('emotion-chart').getContext('2d');
  const labels = Object.keys(distribution);
  const data = Object.values(distribution);

  if (emotionChart) {
    emotionChart.data.labels = labels;
    emotionChart.data.datasets[0].data = data;
    emotionChart.update();
    return;
  }

  emotionChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: '情绪计数',
          data,
          backgroundColor: ['#f9d423', '#a18cd1', '#68a0ff', '#f7797d', '#43cea2']
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          ticks: { color: '#fff' }
        },
        y: {
          beginAtZero: true,
          ticks: { color: '#fff' }
        }
      }
    }
  });
}

refreshUI();

