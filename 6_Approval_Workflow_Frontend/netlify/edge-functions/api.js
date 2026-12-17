const API_TARGET = 'https://approval-workflow-api-jhansi.onrender.com';

export default async (request) => {
  const url = new URL(request.url);
  const headers = new Headers(request.headers);
  headers.delete('origin');
  headers.delete('host');
  const hasBody = !['GET', 'HEAD'].includes(request.method);
  return fetch(new URL(url.pathname + url.search, API_TARGET), {
    method: request.method,
    headers,
    body: hasBody ? await request.arrayBuffer() : undefined,
    redirect: 'manual',
  });
};

export const config = { path: '/api/*' };
