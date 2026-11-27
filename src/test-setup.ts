import { env } from '@/config/env';
import { ROUTES } from '@/routes/constants';
import { API_ENDPOINTS } from '@/config/apiEndpoints';
import apiClient from '@/lib/api/client';

console.log('✅ Environment:', env);
console.log('✅ Routes:', ROUTES);
console.log('✅ API Endpoints:', API_ENDPOINTS);
console.log('✅ API Client:', apiClient.defaults.baseURL);