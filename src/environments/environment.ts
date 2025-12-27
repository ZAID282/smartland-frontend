export const environment = {
  production: false,
  useMockData: true, // استخدام البيانات الوهمية
  apiUrl: 'http://localhost:3000/api', // رابط API المحلي (عند الربط بـ Backend)
  appName: 'SmartLand',
  appVersion: '1.0.0',
  defaultLanguage: 'ar',
  supportedLanguages: ['ar', 'en'],
  itemsPerPage: 10,
  maxFileSize: 5242880, // 5MB in bytes
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/jpg'],
  allowedDocumentTypes: ['application/pdf', 'application/msword'],
  
  // Map Configuration (Leaflet)
  mapConfig: {
    defaultCenter: {
      lat: 31.9454, // عمان، الأردن
      lng: 35.9284
    },
    defaultZoom: 8,
    minZoom: 6,
    maxZoom: 18
  },

  // Pagination
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 25, 50, 100]
  },

  // Session
  sessionTimeout: 3600000, // 1 hour in milliseconds
  
  // Local Storage Keys
  storageKeys: {
    token: 'smartland_token',
    user: 'smartland_user',
    language: 'smartland_language',
    theme: 'smartland_theme'
  },
  
  // Backward compatibility
  tokenKey: 'smartland_token',
  userKey: 'smartland_user',
  langKey: 'smartland_language'
};