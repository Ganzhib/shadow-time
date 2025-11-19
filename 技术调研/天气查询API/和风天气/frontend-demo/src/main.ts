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

const locationInput = document.getElementById('location') as HTMLInputElement;
const langInput = document.getElementById('lang') as HTMLInputElement;
const unitSelect = document.getElementById('unit') as HTMLSelectElement;
const backendInput = document.getElementById('backend') as HTMLInputElement;
const button = document.getElementById('fetch-btn') as HTMLButtonElement;
const result = document.getElementById('result') as HTMLPreElement;

async function fetchWeather() {
  const baseUrl = backendInput.value.replace(/\/$/, '');
  const url = new URL('/api/weather/now', baseUrl);
  url.searchParams.set('location', locationInput.value.trim());
  if (langInput.value.trim()) {
    url.searchParams.set('lang', langInput.value.trim());
  }
  if (unitSelect.value) {
    url.searchParams.set('unit', unitSelect.value);
  }

  result.textContent = '// fetching...';
  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const json = await response.json();
    result.textContent = JSON.stringify(json, null, 2);
  } catch (error) {
    result.textContent = `// error: ${(error as Error).message}`;
  }
}

button.addEventListener('click', fetchWeather);

// auto fetch on load
fetchWeather();


