# Requirements Document

## Introduction

This specification defines the requirements for implementing a comprehensive service layer for the Shadow Time mobile application. The service layer will provide a unified interface for API communication with support for both real API calls and mock data generation, enabling development and testing without backend dependencies.

## Glossary

- **Service Layer**: The abstraction layer that handles all API communication between the mobile frontend and backend services
- **Mock API**: Simulated API responses using generated fake data for development and testing
- **Real API**: Actual HTTP requests to the backend server endpoints
- **API Client**: The HTTP client configuration that handles authentication, headers, and error handling
- **Mock Library**: A library (such as @faker-js/faker or similar) used to generate realistic fake data
- **Service Switch**: A configuration mechanism to toggle between mock and real API implementations

## Requirements

### Requirement 1

**User Story:** As a mobile developer, I want a unified service layer interface, so that I can easily switch between mock and real API implementations without changing component code.

#### Acceptance Criteria

1. WHEN the service layer is imported in a component THEN the system SHALL provide a single consistent API interface regardless of mock/real mode
2. WHEN the mock mode flag is set to true THEN the system SHALL return mock data from the mock service implementations
3. WHEN the mock mode flag is set to false THEN the system SHALL make real HTTP requests to the backend API
4. WHEN switching between mock and real modes THEN the system SHALL maintain the same function signatures and return types
5. WHERE environment variables control the mock mode THEN the system SHALL support both global and per-module mock configuration

### Requirement 2

**User Story:** As a mobile developer, I want mock services to generate realistic fake data, so that I can develop and test features without requiring a running backend.

#### Acceptance Criteria

1. WHEN mock services generate data THEN the system SHALL use a mock data generation library to create realistic values
2. WHEN mock API functions are called THEN the system SHALL simulate network delays to mimic real API behavior
3. WHEN mock data is generated THEN the system SHALL maintain data consistency across multiple calls within a session
4. WHEN mock services create entities THEN the system SHALL generate unique IDs and timestamps
5. WHEN mock services are used THEN the system SHALL support all CRUD operations with in-memory data persistence

### Requirement 3

**User Story:** As a mobile developer, I want real API services to handle authentication automatically, so that I don't need to manually manage tokens in every API call.

#### Acceptance Criteria

1. WHEN real API requests are made THEN the system SHALL automatically retrieve the authentication token from AsyncStorage
2. WHEN the authentication token exists THEN the system SHALL include it in the Authorization header
3. WHEN the user ID exists THEN the system SHALL include it in the x-user-id header
4. WHEN API requests fail with 401 status THEN the system SHALL handle token expiration appropriately
5. WHEN making file upload requests THEN the system SHALL use FormData with appropriate Content-Type headers

### Requirement 4

**User Story:** As a mobile developer, I want comprehensive API coverage for all application modules, so that all features can communicate with the backend.

#### Acceptance Criteria

1. WHEN the authentication module is used THEN the system SHALL provide register, login, refresh token, profile get/update, and logout functions
2. WHEN the diary module is used THEN the system SHALL provide list, timeline, calendar, detail, create, update, delete, and public diary functions
3. WHEN the record module is used THEN the system SHALL provide text, voice, photo creation, file upload, and draft management functions
4. WHEN the analytics module is used THEN the system SHALL provide mood distribution, record frequency, keywords, statistics, trends, heatmap, and insights functions
5. WHEN the theme module is used THEN the system SHALL provide list, detail, apply, and get user theme functions
6. WHEN the weather module is used THEN the system SHALL provide current weather retrieval function
7. WHEN the atmosphere module is used THEN the system SHALL provide templates, stickers, and public diaries functions

### Requirement 5

**User Story:** As a mobile developer, I want TypeScript type definitions for all API requests and responses, so that I can catch type errors at compile time.

#### Acceptance Criteria

1. WHEN API functions are defined THEN the system SHALL provide TypeScript interfaces for all request parameters
2. WHEN API functions are defined THEN the system SHALL provide TypeScript interfaces for all response data
3. WHEN list endpoints are used THEN the system SHALL provide paginated response types with items, total, page, and pageSize
4. WHEN entity types are defined THEN the system SHALL include all required and optional fields with correct types
5. WHEN API functions are called THEN the system SHALL enforce type checking on parameters and return values

### Requirement 6

**User Story:** As a mobile developer, I want consistent error handling across all API calls, so that I can handle failures uniformly in my components.

#### Acceptance Criteria

1. WHEN API requests fail THEN the system SHALL throw errors with descriptive messages
2. WHEN HTTP errors occur THEN the system SHALL include the status code and response body in the error
3. WHEN network errors occur THEN the system SHALL provide clear error messages
4. WHEN mock API calls simulate errors THEN the system SHALL throw errors in the same format as real API errors
5. WHEN errors are thrown THEN the system SHALL allow components to catch and handle them with try-catch blocks

### Requirement 7

**User Story:** As a mobile developer, I want the service layer to support filtering, pagination, and search, so that I can implement efficient data loading in list views.

#### Acceptance Criteria

1. WHEN list endpoints are called with pagination parameters THEN the system SHALL return the requested page of results
2. WHEN list endpoints are called with filter parameters THEN the system SHALL return only items matching the filters
3. WHEN list endpoints are called with search queries THEN the system SHALL return items matching the search term
4. WHEN mock services apply filters THEN the system SHALL implement the same filtering logic as the real API
5. WHEN calendar endpoints are called THEN the system SHALL return data grouped by date

### Requirement 8

**User Story:** As a mobile developer, I want the service layer to be organized by feature modules, so that I can easily locate and maintain API functions.

#### Acceptance Criteria

1. WHEN the service layer is structured THEN the system SHALL organize API functions into feature-based modules (auth, diary, record, etc.)
2. WHEN mock implementations exist THEN the system SHALL mirror the same module structure as real API implementations
3. WHEN the service index exports APIs THEN the system SHALL provide named exports for each module (authAPI, diaryAPI, etc.)
4. WHEN developers import services THEN the system SHALL allow importing from a single entry point
5. WHEN new modules are added THEN the system SHALL follow the established organizational pattern
