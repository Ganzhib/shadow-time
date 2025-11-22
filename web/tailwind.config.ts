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

import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#B3C6E7', // 雾霾蓝 - 主色调
          dark: '#8FA8CC',
        },
        mood: {
          happy: '#FFE0B2',
          calm: '#C8E6C9',
          healing: '#E1BEE7',
          irritated: '#FFCDD2',
          sad: '#BBDEFB',
          tired: '#D7CCC8',
          surprised: '#FFF9C4',
          normal: '#F5F5F5',
        },
      },
    },
  },
  plugins: [],
};

export default config;

