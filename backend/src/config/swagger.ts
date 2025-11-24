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
 * @fileoverview Swagger/OpenAPI configuration for API documentation
 * @author 甘智斌
 * @created 2025
 */

import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Shadow-Time (流影时光) API',
      version: '1.0.0',
      description: `
# Shadow-Time Backend API Documentation

Shadow-Time (流影时光) 是一个情绪日记应用的后端 API 服务。

## 架构

本系统采用三层架构设计：
- **Controller Layer**: 处理 HTTP 请求和响应
- **Service Layer**: 实现业务逻辑
- **Repository Layer**: 封装数据库访问

## 认证

大多数 API 端点需要用户认证。请在请求头中包含用户 ID：

\`\`\`
x-user-id: <your-user-id>
\`\`\`

## 错误响应

所有错误响应遵循统一格式：

\`\`\`json
{
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE",
    "status": 400
  }
}
\`\`\`

## 错误码

- \`VALIDATION_ERROR\` (400): 输入验证失败
- \`UNAUTHORIZED\` (401): 未授权访问
- \`FORBIDDEN\` (403): 权限不足
- \`NOT_FOUND\` (404): 资源不存在
- \`DATABASE_ERROR\` (500): 数据库操作失败
- \`FILE_UPLOAD_ERROR\` (500): 文件上传失败
- \`FILE_DELETE_ERROR\` (500): 文件删除失败
- \`CONFIGURATION_ERROR\` (500): 配置错误
- \`INTERNAL_ERROR\` (500): 内部服务器错误
      `,
      contact: {
        name: '甘智斌',
        email: 'support@shadowtime.com',
      },
      license: {
        name: 'Mulan PSL v2',
        url: 'http://license.coscl.org.cn/MulanPSL2',
      },
    },
    servers: [
      {
        url: 'http://localhost:4000',
        description: 'Development server',
      },
      {
        url: 'https://api.shadowtime.com',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        UserIdHeader: {
          type: 'apiKey',
          in: 'header',
          name: 'x-user-id',
          description: 'User ID for authentication',
        },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'object',
              properties: {
                message: {
                  type: 'string',
                  description: 'Error message',
                },
                code: {
                  type: 'string',
                  description: 'Error code',
                },
                status: {
                  type: 'integer',
                  description: 'HTTP status code',
                },
                details: {
                  type: 'array',
                  description: 'Validation error details (for VALIDATION_ERROR)',
                  items: {
                    type: 'object',
                  },
                },
              },
            },
          },
        },
        WeatherInfo: {
          type: 'object',
          properties: {
            temperature: {
              type: 'number',
              description: 'Temperature in Celsius',
            },
            condition: {
              type: 'string',
              description: 'Weather condition',
            },
            location: {
              type: 'string',
              description: 'Location name',
            },
            humidity: {
              type: 'number',
              description: 'Humidity percentage',
            },
            windSpeed: {
              type: 'number',
              description: 'Wind speed in km/h',
            },
          },
        },
        Diary: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Diary ID',
            },
            user_id: {
              type: 'string',
              format: 'uuid',
              description: 'User ID',
            },
            title: {
              type: 'string',
              description: 'Diary title',
            },
            content: {
              type: 'string',
              description: 'Diary content',
            },
            mood: {
              type: 'string',
              description: 'User mood',
            },
            scene: {
              type: 'string',
              description: 'Scene description',
            },
            tags: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Tags',
            },
            attachments: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Attachment URLs',
            },
            weather: {
              $ref: '#/components/schemas/WeatherInfo',
            },
            visibility: {
              type: 'string',
              enum: ['private', 'public'],
              description: 'Diary visibility',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updated_at: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        Record: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Record ID',
            },
            user_id: {
              type: 'string',
              format: 'uuid',
              description: 'User ID',
            },
            type: {
              type: 'string',
              enum: ['text', 'voice', 'photo'],
              description: 'Record type',
            },
            content: {
              type: 'string',
              description: 'Record content',
            },
            mood: {
              type: 'string',
              description: 'User mood',
            },
            scene: {
              type: 'string',
              description: 'Scene description',
            },
            tags: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Tags',
            },
            attachments: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Attachment URLs',
            },
            metadata: {
              type: 'object',
              description: 'Additional metadata',
            },
            is_draft: {
              type: 'boolean',
              description: 'Whether this is a draft',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updated_at: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        Theme: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Theme ID',
            },
            name: {
              type: 'string',
              description: 'Theme name',
            },
            time: {
              type: 'string',
              description: 'Time of day',
            },
            weather: {
              type: 'string',
              description: 'Weather condition',
            },
            mood: {
              type: 'string',
              description: 'Associated mood',
            },
            gradient: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Color gradient',
            },
            texture: {
              type: 'string',
              description: 'Texture URL',
            },
            preview: {
              type: 'string',
              description: 'Preview image URL',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
          },
        },
        Template: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Template ID',
            },
            name: {
              type: 'string',
              description: 'Template name',
            },
            description: {
              type: 'string',
              description: 'Template description',
            },
            category: {
              type: 'string',
              description: 'Template category',
            },
            preview: {
              type: 'string',
              description: 'Preview image URL',
            },
            content: {
              type: 'string',
              description: 'Template content',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
          },
        },
        Sticker: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Sticker ID',
            },
            name: {
              type: 'string',
              description: 'Sticker name',
            },
            url: {
              type: 'string',
              description: 'Sticker image URL',
            },
            category: {
              type: 'string',
              description: 'Sticker category',
            },
            tags: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Tags',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
          },
        },
      },
    },
    tags: [
      {
        name: 'Auth',
        description: 'Authentication endpoints',
      },
      {
        name: 'Diaries',
        description: 'Diary management endpoints',
      },
      {
        name: 'Records',
        description: 'Record creation endpoints',
      },
      {
        name: 'Analytics',
        description: 'Analytics and statistics endpoints',
      },
      {
        name: 'Themes',
        description: 'Theme management endpoints',
      },
      {
        name: 'Weather',
        description: 'Weather information endpoints',
      },
      {
        name: 'Atmosphere',
        description: 'Templates, stickers, and public diaries',
      },
      {
        name: 'Health',
        description: 'Health check endpoints',
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
