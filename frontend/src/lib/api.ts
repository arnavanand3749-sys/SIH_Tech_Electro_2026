export class API {
  static baseUrl = '/api';

  static async request(endpoint: string, options: RequestInit = {}) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    };

    try {
      const res = await fetch(`${this.baseUrl}${endpoint}`, { ...options, headers });
      const text = await res.text();
      if (!res.ok) {
        let errorMsg = `HTTP Error ${res.status}`;
        try {
          const errJson = JSON.parse(text);
          errorMsg = errJson.error || errJson.message || text;
        } catch {
          errorMsg = text || errorMsg;
        }
        throw new Error(errorMsg);
      }
      return text ? JSON.parse(text) : {};
    } catch (e: any) {
      console.error(`API Error [${endpoint}]:`, e);
      throw e;
    }
  }

  static get(endpoint: string) { return this.request(endpoint); }
  static post(endpoint: string, body: any = {}) { return this.request(endpoint, { method: 'POST', body: JSON.stringify(body) }); }
  static patch(endpoint: string, body: any = {}) { return this.request(endpoint, { method: 'PATCH', body: JSON.stringify(body) }); }
  static delete(endpoint: string) { return this.request(endpoint, { method: 'DELETE' }); }
}
