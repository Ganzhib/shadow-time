# Middleware Documentation

## Error Handler

The error handler middleware automatically catches and formats all errors in the application.

### Features
- Handles custom `AppError` and its subclasses
- Handles Zod validation errors (`ZodError`)
- Handles unknown errors with sanitized messages
- Returns consistent error response format

### Usage

Already registered globally in `server.ts`:

```typescript
app.use(errorHandler);
```

### Error Response Format

```json
{
  "error": {
    "message": "Error message",
    "code": "ERROR_CODE",
    "status": 400,
    "details": [] // Only for validation errors
  }
}
```

## Validation Middleware

The validation middleware provides request validation using Zod schemas.

### Functions

#### `validateBody(schema: ZodSchema)`
Validates request body against a Zod schema.

#### `validateQuery(schema: ZodSchema)`
Validates query parameters against a Zod schema.

#### `validateParams(schema: ZodSchema)`
Validates URL parameters against a Zod schema.

#### `validate({ body?, query?, params? })`
Combined validation for multiple request parts.

### Usage Examples

#### Option 1: Validation in Routes (Recommended for reusable validation)

```typescript
import { Router } from 'express';
import { validateBody, validateQuery, validateParams } from '../middlewares/validator.js';
import { DiaryInputSchema, DiaryListQuerySchema, DiaryIdSchema } from '../validators/diary.validator.js';

const router = Router();

// Validate body
router.post('/', 
  validateBody(DiaryInputSchema),
  (req, res, next) => controller.create(req, res, next)
);

// Validate query parameters
router.get('/', 
  validateQuery(DiaryListQuerySchema),
  (req, res, next) => controller.list(req, res, next)
);

// Validate URL parameters
router.get('/:id', 
  validateParams(DiaryIdSchema),
  (req, res, next) => controller.detail(req, res, next)
);

// Combined validation
router.put('/:id',
  validate({
    params: DiaryIdSchema,
    body: DiaryUpdateSchema
  }),
  (req, res, next) => controller.update(req, res, next)
);
```

#### Option 2: Validation in Controllers (Current approach)

```typescript
export class DiaryController extends BaseController {
  create = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const input = DiaryInputSchema.parse(req.body); // Validation here
    return await this.diaryService.create(userId, input);
  });
}
```

### Benefits of Route-Level Validation

1. **Early validation**: Errors caught before reaching controller
2. **Reusability**: Same validation can be applied to multiple routes
3. **Cleaner controllers**: Controllers focus on business logic
4. **Consistent error handling**: All validation errors handled uniformly

### Benefits of Controller-Level Validation

1. **Simpler routes**: No middleware chain needed
2. **Type safety**: Parsed data immediately available in controller
3. **Flexibility**: Easy to add custom validation logic

Both approaches work correctly with the error handler middleware, which automatically converts `ZodError` to 400 responses.

## Upload Middleware

Handles file uploads using multer.

### Available Middleware

- `uploadAudio`: For audio file uploads only
- `uploadImage`: For image file uploads only
- `uploadFile`: For both audio and image file uploads

### Usage

```typescript
import { uploadAudio, uploadImage, uploadFile } from '../middlewares/upload.js';

// Single audio file upload
router.post('/voice', uploadAudio.single('audio'), controller.createVoiceRecord);

// Multiple image file upload
router.post('/photo', uploadImage.array('photos', 10), controller.createPhotoRecord);

// General file upload (audio or image)
router.post('/upload', uploadFile.single('file'), controller.uploadFile);
```
