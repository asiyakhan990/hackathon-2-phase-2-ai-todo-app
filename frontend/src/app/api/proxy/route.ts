import { NextRequest } from 'next/server';
import { authClient } from '@/lib/better-auth-client';

// Proxy route to forward requests to the backend with proper authentication
export async function GET(request: NextRequest) {
  return handleProxyRequest(request, 'GET');
}

export async function POST(request: NextRequest) {
  return handleProxyRequest(request, 'POST');
}

export async function PUT(request: NextRequest) {
  return handleProxyRequest(request, 'PUT');
}

export async function PATCH(request: NextRequest) {
  return handleProxyRequest(request, 'PATCH');
}

export async function DELETE(request: NextRequest) {
  return handleProxyRequest(request, 'DELETE');
}

async function handleProxyRequest(request: NextRequest, method: string) {
  try {
    // Get the Better Auth session to extract user information
    const session = await authClient.getSession();

    if (!session?.user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Get the target URL from the request
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    const requestUrl = new URL(request.url);
    const targetPath = requestUrl.pathname.replace('/api/proxy', ''); // Remove proxy prefix
    const fullTargetUrl = `${backendUrl}${targetPath}${requestUrl.search}`;

    // Prepare headers
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Forward authorization header if available
    if (session.session?.token) {
      headers['Authorization'] = `Bearer ${session.session.token}`;
    }

    // Add the user ID as a header that the backend can verify
    headers['X-User-ID'] = session.user.id;

    // Get request body if available
    let body = null;
    if (method !== 'GET' && method !== 'HEAD') {
      body = await request.text();
    }

    // Forward the request to the backend
    const response = await fetch(fullTargetUrl, {
      method,
      headers,
      body: body || undefined,
    });

    // Return the backend response
    const responseText = await response.text();

    return new Response(responseText, {
      status: response.status,
      headers: {
        'Content-Type': 'application/json',
        ...Object.fromEntries(response.headers.entries()),
      },
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return new Response(JSON.stringify({ error: 'Proxy error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}