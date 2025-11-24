# Implementation Plan

- [x] 1. Set up base infrastructure and shared utilities





  - Create `mobile/services/base.ts` with delay, generateId, and constants
  - Create `mobile/services/types.ts` with all TypeScript interfaces
  - Set up environment variable configuration helpers
  - _Requirements: 1.5, 2.2, 2.4, 5.1, 5.2_

- [x] 1.1 Write property test for ID uniqueness







  - **Property 7: Mock entities have unique IDs**
  - **Validates: Requirements 2.4**




- [x] 2. Implement HTTP client for real API calls


  - Create `mobile/services/api/index.ts` with request and uploadRequest functions
  - Implement automatic token retrieval from AsyncStorage
  - Add Authorization and x-user-id header injection
  - Implement unified error handling with status codes
  - Configure base URL from environment variables
  - _Requirements: 3.1, 3.2, 3.3, 3.5, 6.1, 6.2_

- [ ]* 2.1 Write property test for authentication header injection
  - **Property 9: Authentication headers are injected**
  - **Validates: Requirements 3.1, 3.2, 3.3**

- [ ]* 2.2 Write unit tests for HTTP client error handling
  - Test 401 status handling

  - Test network error messages


  - Test error format consistency
  - _Requirements: 3.4, 6.1, 6.2, 6.3_

- [ ] 3. Implement Authentication module
- [x] 3.1 Create mock implementation in `mobile/services/mock/auth/index.ts`


  - Implement register, login, refreshToken, getProfile, updateProfile, logout
  - Use in-memory user storage
  - Generate mock tokens and user data
  - Simulate network delays
  - _Requirements: 4.1, 2.2, 2.3_

- [ ] 3.2 Create real API implementation in `mobile/services/api/auth.ts`
  - Implement all authentication endpoints
  - Handle token storage after login/register


  - Clear storage on logout
  - _Requirements: 4.1_

- [ ]* 3.3 Write property test for mock data persistence
  - **Property 6: Mock data persistence within session**


  - **Validates: Requirements 2.3, 2.5**

- [ ] 4. Implement Diary module
- [ ] 4.1 Create mock implementation in `mobile/services/mock/diary/index.ts`
  - Implement list, timeline, calendar, detail, create, update, delete, publicDiaries
  - Add filtering helpers for mood, scene, search, date range
  - Implement pagination logic
  - Implement calendar date grouping
  - _Requirements: 4.2, 7.1, 7.2, 7.3, 7.5_

- [ ] 4.2 Create real API implementation in `mobile/services/api/diary.ts`
  - Implement all diary endpoints with query parameters
  - Handle pagination, filtering, and search
  - _Requirements: 4.2_

- [ ]* 4.3 Write property test for CRUD round-trip
  - **Property 8: CRUD operations round-trip correctly**
  - **Validates: Requirements 2.5**

- [ ]* 4.4 Write property test for query parameter filtering
  - **Property 13: Query parameters filter results correctly**


  - **Validates: Requirements 7.1, 7.2, 7.3**

- [x] 4.5 Write property test for calendar date grouping




  - **Property 15: Calendar responses group by date**
  - **Validates: Requirements 7.5**

- [ ]* 4.6 Write property test for paginated response structure
  - **Property 10: Paginated responses have required structure**
  - **Validates: Requirements 5.3**

- [ ] 5. Implement Record module
- [ ] 5.1 Create mock implementation in `mobile/services/mock/record/index.ts`
  - Implement createText, createVoice, createPhoto, uploadFile, getDraft, saveDraft


  - Handle file attachments with mock CDN URLs
  - Implement draft storage
  - _Requirements: 4.3_



- [ ] 5.2 Create real API implementation in `mobile/services/api/record.ts`
  - Implement text, voice, and photo record creation
  - Implement file upload with FormData
  - Implement draft management


  - _Requirements: 4.3, 3.5_

- [x]* 5.3 Write unit tests for file upload functionality


  - Test FormData construction
  - Test upload request format
  - _Requirements: 3.5_



- [ ] 6. Implement Analytics module
- [x] 6.1 Create mock implementation in `mobile/services/mock/analytics/index.ts`


  - Implement getMoodDistribution, getRecordFrequency, getKeywords
  - Implement getStatistics, getMoodTrends, getActivityHeatmap, getInsights
  - Generate realistic analytics data from mock diaries


  - _Requirements: 4.4_

- [ ] 6.2 Create real API implementation in `mobile/services/api/analytics.ts`
  - Implement all analytics endpoints


  - Handle date range parameters
  - _Requirements: 4.4_



- [ ] 7. Implement Theme module
- [ ] 7.1 Create mock implementation in `mobile/services/mock/theme/index.ts`
  - Implement list, detail, apply, getUserTheme
  - Use theme presets from mockData
  - _Requirements: 4.5_

- [x] 7.2 Create real API implementation in `mobile/services/api/theme.ts`


  - Implement all theme endpoints
  - _Requirements: 4.5_



- [ ] 8. Implement Weather module
- [ ] 8.1 Create mock implementation in `mobile/services/mock/weather/index.ts`
  - Implement getCurrent with mock weather data
  - Support location parameter
  - _Requirements: 4.6_

- [ ] 8.2 Create real API implementation in `mobile/services/api/weather.ts`
  - Implement weather endpoint
  - _Requirements: 4.6_

- [ ] 9. Implement Atmosphere module
- [ ] 9.1 Create mock implementation in `mobile/services/mock/atmosphere/index.ts`
  - Implement getTemplates, getTemplateDetail, getStickers, getStickerCategories


  - Implement getPublicDiaries, likePublicDiary
  - Generate mock templates and stickers
  - _Requirements: 4.7_

- [ ] 9.2 Create real API implementation in `mobile/services/api/atmosphere.ts`
  - Implement all atmosphere endpoints
  - _Requirements: 4.7_

- [ ] 10. Create unified service layer entry point
- [ ] 10.1 Create `mobile/services/index.ts` with mode switching logic
  - Read EXPO_PUBLIC_USE_MOCK environment variable
  - Support per-module mock configuration overrides
  - Export unified API object with all modules
  - Export default api object
  - _Requirements: 1.1, 1.2, 1.3, 1.5, 8.3_

- [ ] 10.2 Create `mobile/services/mock/index.ts` aggregator
  - Import and export all mock module implementations
  - _Requirements: 8.2_

- [ ] 10.3 Create `mobile/services/api/index.ts` aggregator (update existing)
  - Import and export all real API module implementations
  - Keep existing HTTP client functions
  - _Requirements: 8.1_

- [ ]* 10.4 Write property test for mode switching
  - **Property 1: Mode switching preserves interface**
  - **Property 2: Mock mode returns mock data**
  - **Property 3: Real mode makes HTTP requests**
  - **Validates: Requirements 1.1, 1.2, 1.3, 1.4**

- [ ]* 10.5 Write property test for configuration precedence
  - **Property 4: Module-specific configuration overrides global**
  - **Validates: Requirements 1.5**

- [ ] 11. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 12. Update documentation and examples
  - Update `mobile/services/README.md` with usage examples
  - Add environment variable configuration guide
  - Document migration path for existing code
  - Add TypeScript usage examples
  - _Requirements: 8.4_

- [ ]* 12.1 Write integration tests for end-to-end flows
  - Test complete authentication flow
  - Test diary CRUD with filtering
  - Test record creation with file upload
  - Test error propagation to components
  - _Requirements: 6.5_

- [ ]* 12.2 Write property test for mock network delay
  - **Property 5: Mock calls simulate network delay**
  - **Validates: Requirements 2.2**

- [ ]* 12.3 Write property test for error format consistency
  - **Property 11: API errors contain descriptive information**
  - **Property 12: Mock and real errors have consistent format**
  - **Validates: Requirements 6.1, 6.2, 6.4**

- [ ]* 12.4 Write property test for mock filtering behavior
  - **Property 14: Mock filtering matches real API behavior**
  - **Validates: Requirements 7.4**

- [ ] 13. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
