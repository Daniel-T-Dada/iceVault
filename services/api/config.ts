const DEFAULT_API_BASE_URL = 'https://coldroom-backend-arwo.onrender.com';

export const API_BASE_URL = (
    process.env.EXPO_PUBLIC_API_URL?.trim() || DEFAULT_API_BASE_URL
).replace(/\/+$/, '');

export const USE_MOCK_AUTH = process.env.EXPO_PUBLIC_USE_MOCK_AUTH === 'true';
