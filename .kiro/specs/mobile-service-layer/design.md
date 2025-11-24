# Design Document

## Overview

The mobile service layer provides a unified, type-safe interface for all API communication in the Shadow Time mobile application. It implements a dual-mode architecture that seamlessly switches between mock data (for development/testing) and real API calls (for production) without requiring code changes in consuming components.

The design follows a modular, feature-based organization with seven core modules: Authentication, Diary, Record, Analytics, Theme, Weather, and Atmosphere. Each module provides both mock and real implementations behind a consistent interface.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   React Components                       │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Service Layer (index.ts)                    │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Mode Switch (useMock flag)                      │  │
│  └──────────────┬───────────────────┬────────────────┘  │
│                 │                   │                    │
│        ┌────────▼────────┐  ┌──────▼──────────┐        │
│        │  Mock Services  │  │  Real API       │        │
│        │  (faker data)   │  │  (HTTP client)  │        │
│        └─────────────────┘  └─────────────────┘        │
└─────────────────────────────────────────────────────────┘
                     │                   │
                     │                   ▼
                     │          ┌─────────────────┐
                     │          │  Backend API    │
                     │          │  (Express.js)   │
                     │          └─────────────────┘
                     ▼
            ┌─────────────────┐
            │  In-Memory Mock │
            │  Data Store     │
            └─────────────────┘
```

### Directory Structure

```
mobile/services/
├── index.ts                 # Main entry point with mode switching
├── types.ts                 # Shared TypeScript type definitions
├── base.ts                  # Shared utilities (delay, generateId, etc.)
├── api/
│   ├── index.ts            # Real API client configuration
│   ├── auth.ts             # Authentication API
│   ├── diary.ts            # Diary API
│   ├── record.ts           # Record API
│   ├── analytics.ts        # Analytics API
│   ├── theme.ts            # Theme API
│   ├── weather.ts          # Weather API
│   └── atmosphere.ts       # Atmosphere API
└── mock/
    ├── index.ts            # Mock API aggregator
    ├── auth/
    │   └── index.ts        # Auth mock implementation
    ├── diary/
    │   └── index.ts        # Diary mock implementation
    ├── record/
    │   └── index.ts        # Record mock implementation
    ├── analytics/
    │   └── index.ts        # Analytics mock implementation
    ├── theme/
    │   └── index.ts        # Theme mock implementation
    ├── weather/
    │   └── index.ts        # Weather mock implementation
    └── atmosphere/
        └── index.ts        # Atmosphere mock implementation
```

## Components and Interfaces

### 1. Service Index (services/index.ts)

The main entry point that exports all API modules with mode switching logic.

**Interface:**
```typescript
export const api = {
  auth: useMock ? mockAPI.auth : realAPI.auth,
  diary: useMock ? mockAPI.diary : realAPI.diary,
  record: useMock ? mockAPI.record : realAPI.record,
  analytics: useMock ? mockAPI.analytics : realAPI.analytics,
  theme: useMock ? mockAPI.theme : realAPI.theme,
  weather: useMock ? mockAPI.weather : realAPI.weather,
  atmosphere: useMock ? mockAPI.atmosphere : realAPI.atmosphere,
};

export default api;
```

**Configuration:**
- Global mock mode: `EXPO_PUBLIC_USE_MOCK` (default: true)
- Per-module override: `EXPO_PUBLIC_USE_MOCK_<MODULE>` (e.g., `EXPO_PUBLIC_USE_MOCK_DIARY`)

### 2. Base Utilities (services/base.ts)

Shared utility functions used by both mock and real implementations.

**Functions:**
- `delay(ms: number)`: Simulates network latency
- `generateId()`: Generates unique IDs for mock entities
- `MOCK_USER_ID`: Constant user ID for mock data
- `MOCK_CDN`: Mock CDN URL for file attachments

### 3. HTTP Client (services/api/index.ts)

Configures the HTTP client for real API calls with authentication and error handling.

**Features:**
- Base URL from `EXPO_PUBLIC_API_URL`
- Automatic token injection from AsyncStorage
- User ID header injection
- Unified error handling
- Support for JSON and FormData requests

**Interface:**
```typescript
export async function request<T>(
  endpoint: string,
  options?: RequestOptions
): Promise<T>;

export async function uploadRequest<T>(
  endpoint: string,
  formData: FormData
): Promise<T>;
```

### 4. Type Definitions (services/types.ts)

Centralized TypeScript interfaces for all API entities and operations.

**Key Types:**
- Entity types: `User`, `Diary`, `Record`, `Theme`, etc.
- Input types: `RegisterInput`, `DiaryInput`, `RecordInput`, etc.
- Response types: `AuthResponse`, `DiaryListResponse`, `PaginatedResponse<T>`, etc.
- Query types: `DiaryListQuery`, `AnalyticsQuery`, etc.

## Data Models

### Authentication Module

```typescript
interface User {
  id: string;
  email: string;
  nickname?: string;
  avatar?: string;
  signature?: string;
  createdAt: string;
  updatedAt: string;
}

interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

interface RegisterInput {
  email: string;
  password: string;
  nickname?: string;
}

interface LoginInput {
  email: string;
  password: string;
}
```

### Diary Module

```typescript
interface Diary {
  id: string;
  userId: string;
  title: string;
  content: string;
  mood?: string;
  scene?: string;
  tags: string[];
  attachments: string[];
  weather?: WeatherInfo;
  visibility: 'private' | 'public';
  createdAt: string;
  updatedAt: string;
}

interface DiaryInput {
  title: string;
  content: string;
  mood?: string;
  scene?: string;
  tags?: string[];
  attachments?: string[];
  weather?: WeatherInfo;
  visibility?: 'private' | 'public';
}

interface DiaryListQuery {
  page?: number;
  pageSize?: number;
  mood?: string;
  scene?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
  visibility?: 'private' | 'public';
}

interface DiaryListResponse {
  items: Diary[];
  total: number;
  page: number;
  pageSize: number;
}

interface DiaryCalendarResponse {
  [date: string]: {
    id: string;
    title: string;
    mood?: string;
    createdAt: string;
  }[];
}
```

### Record Module

```typescript
interface Record {
  id: string;
  userId: string;
  type: 'text' | 'voice' | 'photo';
  content?: string;
  mood: string;
  scene?: string;
  tags: string[];
  attachments: string[];
  duration?: number; // for voice records
  isDraft: boolean;
  createdAt: string;
  updatedAt: string;
}

interface TextRecordInput {
  content: string;
  mood: string;
  scene?: string;
  tags?: string[];
  isDraft?: boolean;
}

interface VoiceRecordInput {
  mood: string;
  scene?: string;
  tags?: string[];
  duration?: number;
}

interface PhotoRecordInput {
  content?: string;
  mood: string;
  scene?: string;
  tags?: string[];
}

interface FileUploadResponse {
  url: string;
  filename: string;
  size: number;
}
```

### Analytics Module

```typescript
interface MoodDistribution {
  mood: string;
  count: number;
  percentage: number;
}

interface RecordFrequency {
  date: string;
  count: number;
}

interface Keyword {
  text: string;
  weight: number;
}

interface Statistics {
  totalDiaries: number;
  totalRecords: number;
  currentStreak: number;
  longestStreak: number;
  averageMood: number;
}

interface MoodTrend {
  date: string;
  mood: string;
  sentiment: number;
}

interface ActivityHeatmap {
  date: string;
  value: number;
}

interface Insight {
  type: 'mood' | 'activity' | 'keyword' | 'pattern';
  title: string;
  description: string;
  data: any;
}
```

### Theme Module

```typescript
interface Theme {
  id: string;
  name: string;
  time: string;
  weather: string;
  mood: string;
  gradient: [string, string];
  texture: string;
  preview?: string;
}
```

### Weather Module

```typescript
interface WeatherInfo {
  temperature: number;
  condition: string;
  location: string;
  humidity?: number;
  windSpeed?: number;
}
```

### Atmosphere Module

```typescript
interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  preview: string;
  content: string;
}

interface Sticker {
  id: string;
  name: string;
  url: string;
  category: string;
  tags: string[];
}

interface PublicDiary {
  id: string;
  userId: string;
  username: string;
  userAvatar?: string;
  title: string;
  content: string;
  mood: string;
  tags: string[];
  attachments: string[];
  likes: number;
  isLiked: boolean;
  createdAt: string;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Acceptance Criteria Testing Prework

1.1 WHEN the service layer is imported in a component THEN the system SHALL provide a single consistent API interface regardless of mock/real mode
  Thoughts: This is about the interface consistency across modes. We can test that both mock and real implementations expose the same function signatures and that switching modes doesn't break the interface.
  Testable: yes - property

1.2 WHEN the mock mode flag is set to true THEN the system SHALL return mock data from the mock service implementations
  Thoughts: This tests the mode switching logic. We can verify that when useMock is true, the returned API object points to mock implementations.
  Testable: yes - property

1.3 WHEN the mock mode flag is set to false THEN the system SHALL make real HTTP requests to the backend API
  Thoughts: This tests the opposite mode. We can verify that when useMock is false, real API implementations are used.
  Testable: yes - property

1.4 WHEN switching between mock and real modes THEN the system SHALL maintain the same function signatures and return types
  Thoughts: This is about type consistency. We can verify that both implementations satisfy the same TypeScript interfaces.
  Testable: yes - property

1.5 WHERE environment variables control the mock mode THEN the system SHALL support both global and per-module mock configuration
  Thoughts: This tests configuration precedence. We can verify that module-specific env vars override global settings.
  Testable: yes - property

2.1 WHEN mock services generate data THEN the system SHALL use a mock data generation library to create realistic values
  Thoughts: This tests that mock data uses a library rather than hardcoded values. We can verify that generated data has realistic patterns.
  Testable: yes - example

2.2 WHEN mock API functions are called THEN the system SHALL simulate network delays to mimic real API behavior
  Thoughts: This tests timing behavior. We can measure that mock calls take non-zero time.
  Testable: yes - property

2.3 WHEN mock data is generated THEN the system SHALL maintain data consistency across multiple calls within a session
  Thoughts: This tests data persistence. We can verify that creating an entity and then fetching it returns the same data.
  Testable: yes - property

2.4 WHEN mock services create entities THEN the system SHALL generate unique IDs and timestamps
  Thoughts: This tests ID uniqueness. We can verify that multiple create calls produce different IDs.
  Testable: yes - property

2.5 WHEN mock services are used THEN the system SHALL support all CRUD operations with in-memory data persistence
  Thoughts: This is a round-trip property. We can verify that create, read, update, delete operations work correctly together.
  Testable: yes - property

3.1 WHEN real API requests are made THEN the system SHALL automatically retrieve the authentication token from AsyncStorage
  Thoughts: This tests automatic token injection. We can verify that requests include the Authorization header when a token exists.
  Testable: yes - property

3.2 WHEN the authentication token exists THEN the system SHALL include it in the Authorization header
  Thoughts: This is similar to 3.1 and can be combined.
  Testable: yes - property (redundant with 3.1)

3.3 WHEN the user ID exists THEN the system SHALL include it in the x-user-id header
  Thoughts: This tests user ID injection. We can verify that requests include the x-user-id header when a user ID exists.
  Testable: yes - property

3.4 WHEN API requests fail with 401 status THEN the system SHALL handle token expiration appropriately
  Thoughts: This tests error handling for a specific status code. We can verify that 401 responses trigger appropriate error handling.
  Testable: yes - example

3.5 WHEN making file upload requests THEN the system SHALL use FormData with appropriate Content-Type headers
  Thoughts: This tests file upload behavior. We can verify that upload requests use FormData.
  Testable: yes - example

4.1-4.7 Module coverage criteria
  Thoughts: These test that specific functions exist in each module. These are structural tests about API completeness.
  Testable: yes - example (for each module)

5.1 WHEN API functions are defined THEN the system SHALL provide TypeScript interfaces for all request parameters
  Thoughts: This is a compile-time property enforced by TypeScript. If code compiles, this property holds.
  Testable: no (compile-time check)

5.2 WHEN API functions are defined THEN the system SHALL provide TypeScript interfaces for all response data
  Thoughts: Same as 5.1, compile-time enforcement.
  Testable: no (compile-time check)

5.3 WHEN list endpoints are used THEN the system SHALL provide paginated response types with items, total, page, and pageSize
  Thoughts: This tests response structure. We can verify that list responses contain the required fields.
  Testable: yes - property

5.4 WHEN entity types are defined THEN the system SHALL include all required and optional fields with correct types
  Thoughts: Compile-time enforcement by TypeScript.
  Testable: no (compile-time check)

5.5 WHEN API functions are called THEN the system SHALL enforce type checking on parameters and return values
  Thoughts: Compile-time enforcement by TypeScript.
  Testable: no (compile-time check)

6.1 WHEN API requests fail THEN the system SHALL throw errors with descriptive messages
  Thoughts: This tests error handling. We can verify that failed requests throw errors with messages.
  Testable: yes - property

6.2 WHEN HTTP errors occur THEN the system SHALL include the status code and response body in the error
  Thoughts: This tests error content. We can verify that HTTP errors contain status and body information.
  Testable: yes - property

6.3 WHEN network errors occur THEN the system SHALL provide clear error messages
  Thoughts: This tests network error handling. We can verify that network failures produce clear messages.
  Testable: yes - example

6.4 WHEN mock API calls simulate errors THEN the system SHALL throw errors in the same format as real API errors
  Thoughts: This tests error format consistency. We can verify that mock and real errors have the same structure.
  Testable: yes - property

6.5 WHEN errors are thrown THEN the system SHALL allow components to catch and handle them with try-catch blocks
  Thoughts: This is about JavaScript error mechanics, which is language-level behavior.
  Testable: no

7.1 WHEN list endpoints are called with pagination parameters THEN the system SHALL return the requested page of results
  Thoughts: This tests pagination logic. We can verify that page and pageSize parameters correctly slice results.
  Testable: yes - property

7.2 WHEN list endpoints are called with filter parameters THEN the system SHALL return only items matching the filters
  Thoughts: This tests filtering logic. We can verify that filter parameters correctly filter results.
  Testable: yes - property

7.3 WHEN list endpoints are called with search queries THEN the system SHALL return items matching the search term
  Thoughts: This tests search logic. We can verify that search parameters correctly filter results.
  Testable: yes - property

7.4 WHEN mock services apply filters THEN the system SHALL implement the same filtering logic as the real API
  Thoughts: This tests behavioral equivalence. We can verify that mock and real APIs produce similar results for the same queries.
  Testable: yes - property

7.5 WHEN calendar endpoints are called THEN the system SHALL return data grouped by date
  Thoughts: This tests grouping logic. We can verify that calendar responses group entries by date keys.
  Testable: yes - property

8.1 WHEN the service layer is structured THEN the system SHALL organize API functions into feature-based modules
  Thoughts: This is about code organization, which is a structural property.
  Testable: no

8.2 WHEN mock implementations exist THEN the system SHALL mirror the same module structure as real API implementations
  Thoughts: This is about directory structure consistency.
  Testable: no

8.3 WHEN the service index exports APIs THEN the system SHALL provide named exports for each module
  Thoughts: This tests export structure. We can verify that the index exports the expected module names.
  Testable: yes - example

8.4 WHEN developers import services THEN the system SHALL allow importing from a single entry point
  Thoughts: This tests import capability, which is a language feature.
  Testable: no

8.5 WHEN new modules are added THEN the system SHALL follow the established organizational pattern
  Thoughts: This is a development guideline, not a testable property.
  Testable: no

### Property Reflection

After reviewing all testable properties, I've identified the following consolidations:

- **Properties 3.1 and 3.2** are redundant - both test token injection. Combine into single property.
- **Properties 6.1 and 6.2** can be combined - both test error content.
- **Properties 7.1, 7.2, and 7.3** all test query parameter handling - can be combined into a single comprehensive property about query parameter processing.

### Correctness Properties

**Property 1: Mode switching preserves interface**
*For any* API module and any function in that module, switching between mock and real mode should not change the function signature or return type structure
**Validates: Requirements 1.1, 1.4**

**Property 2: Mock mode returns mock data**
*For any* API call when useMock is true, the returned data should come from mock implementations and not make network requests
**Validates: Requirements 1.2**

**Property 3: Real mode makes HTTP requests**
*For any* API call when useMock is false, the system should make actual HTTP requests to the configured backend URL
**Validates: Requirements 1.3**

**Property 4: Module-specific configuration overrides global**
*For any* module with a specific mock configuration, that configuration should take precedence over the global mock setting
**Validates: Requirements 1.5**

**Property 5: Mock calls simulate network delay**
*For any* mock API call, the execution time should be greater than zero to simulate network latency
**Validates: Requirements 2.2**

**Property 6: Mock data persistence within session**
*For any* entity created via mock API, subsequent read operations should return the same entity data until it is modified or deleted
**Validates: Requirements 2.3, 2.5**

**Property 7: Mock entities have unique IDs**
*For any* two entities created via mock API, their IDs should be different
**Validates: Requirements 2.4**

**Property 8: CRUD operations round-trip correctly**
*For any* entity, creating it, reading it back, updating it, and reading again should reflect all changes correctly
**Validates: Requirements 2.5**

**Property 9: Authentication headers are injected**
*For any* real API request when auth token and user ID exist in storage, the request should include Authorization and x-user-id headers
**Validates: Requirements 3.1, 3.2, 3.3**

**Property 10: Paginated responses have required structure**
*For any* list endpoint response, it should contain items array, total count, page number, and pageSize
**Validates: Requirements 5.3**

**Property 11: API errors contain descriptive information**
*For any* failed API request, the thrown error should contain a message and, for HTTP errors, status code and response body
**Validates: Requirements 6.1, 6.2**

**Property 12: Mock and real errors have consistent format**
*For any* error condition, mock and real API implementations should throw errors with the same structure
**Validates: Requirements 6.4**

**Property 13: Query parameters filter results correctly**
*For any* list endpoint with query parameters (pagination, filters, search), the returned items should match all specified criteria
**Validates: Requirements 7.1, 7.2, 7.3**

**Property 14: Mock filtering matches real API behavior**
*For any* query parameters applied to mock services, the filtering logic should produce results consistent with real API behavior
**Validates: Requirements 7.4**

**Property 15: Calendar responses group by date**
*For any* calendar endpoint response, entries should be grouped by date keys in YYYY-MM-DD format
**Validates: Requirements 7.5**

## Error Handling

### Error Types

1. **Network Errors**: Connection failures, timeouts
2. **HTTP Errors**: 4xx and 5xx status codes
3. **Validation Errors**: Invalid input data
4. **Authentication Errors**: Missing or expired tokens
5. **Not Found Errors**: Requested resource doesn't exist

### Error Response Format

```typescript
interface APIError extends Error {
  message: string;
  status?: number;
  body?: any;
  code?: string;
}
```

### Error Handling Strategy

- All API functions throw errors on failure
- Errors include descriptive messages for debugging
- HTTP errors include status code and response body
- Mock errors simulate the same format as real errors
- Components use try-catch blocks to handle errors
- Authentication errors (401) can trigger token refresh logic

## Testing Strategy

### Unit Testing

Unit tests will verify:
- Individual API function behavior
- Mock data generation correctness
- Error handling for specific scenarios
- Type definition completeness
- Configuration parsing logic

Example unit tests:
- Test that `generateId()` produces unique IDs
- Test that `delay()` waits the specified time
- Test that mock diary creation adds to in-memory store
- Test that real API client constructs correct URLs
- Test that error responses are properly formatted

### Property-Based Testing

Property-based tests will use **fast-check** library for React Native/TypeScript to verify universal properties across many inputs.

Each property-based test should run a minimum of 100 iterations to ensure thorough coverage.

Property tests will verify:
- **Property 1**: Interface consistency across modes
- **Property 6**: Data persistence in mock services
- **Property 7**: ID uniqueness in generated entities
- **Property 8**: CRUD round-trip correctness
- **Property 10**: Paginated response structure
- **Property 13**: Query parameter filtering accuracy
- **Property 15**: Calendar date grouping correctness

Each property-based test must be tagged with a comment explicitly referencing the correctness property from the design document using this format: `// Feature: mobile-service-layer, Property X: [property text]`

### Integration Testing

Integration tests will verify:
- End-to-end API call flows
- Mode switching behavior
- Authentication token management
- File upload functionality
- Error propagation to components

### Testing Tools

- **Jest**: Unit test framework
- **fast-check**: Property-based testing library
- **React Native Testing Library**: Component integration tests
- **MSW (Mock Service Worker)**: HTTP mocking for real API tests (optional)

## Implementation Notes

### Mock Data Generation

Use existing mock data patterns from `mobile/services/mock/diary/index.ts` as reference. Mock implementations should:
- Maintain in-memory arrays of entities
- Implement helper functions for filtering, pagination, and sorting
- Use `delay()` to simulate network latency (150-300ms)
- Generate realistic data with proper timestamps and IDs

### Real API Implementation

Real API implementations should:
- Use the shared `request()` and `uploadRequest()` functions
- Construct endpoint URLs following REST conventions
- Pass query parameters for filtering and pagination
- Handle FormData for file uploads
- Let the HTTP client handle authentication headers

### Environment Configuration

```env
# Global mock mode (default: true for development)
EXPO_PUBLIC_USE_MOCK=true

# Per-module overrides
EXPO_PUBLIC_USE_MOCK_AUTH=false
EXPO_PUBLIC_USE_MOCK_DIARY=true
EXPO_PUBLIC_USE_MOCK_RECORD=true
EXPO_PUBLIC_USE_MOCK_ANALYTICS=true
EXPO_PUBLIC_USE_MOCK_THEME=true
EXPO_PUBLIC_USE_MOCK_WEATHER=false
EXPO_PUBLIC_USE_MOCK_ATMOSPHERE=true

# API base URL
EXPO_PUBLIC_API_URL=http://localhost:4000/api
```

### Migration Path

For existing code using mock data:
1. Keep existing mock implementations in `mobile/services/mock/`
2. Create corresponding real API implementations in `mobile/services/api/`
3. Update imports to use the unified service layer from `mobile/services/index.ts`
4. Configure environment variables to control mock/real mode
5. Test with mock mode first, then gradually enable real APIs

## Dependencies

- **@react-native-async-storage/async-storage**: Token and user ID storage
- **expo-constants**: Environment variable access
- **TypeScript**: Type safety and interfaces
- **fast-check**: Property-based testing (dev dependency)
- **Jest**: Unit testing framework (dev dependency)

No additional mock data generation library is required as the existing mock implementations use hardcoded realistic data patterns, which is sufficient for development needs.
