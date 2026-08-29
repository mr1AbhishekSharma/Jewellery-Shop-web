import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:8000";

async function proxyRequest(
  request: NextRequest,
  path: string
): Promise<NextResponse> {
  // Backend URLs are at /dashboard/ not /api/dashboard/
  // Ensure path ends with / as Django requires trailing slashes
  const normalizedPath = path.endsWith('/') ? path : `${path}/`;
  const url = `${API_BASE_URL}/dashboard/${normalizedPath}`;
  console.log(`[PROXY] ${request.method} ${url}`);
  
  const cookieHeader = request.headers.get("cookie");
  
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    "Origin": "http://localhost:3000",
    "Referer": "http://localhost:3000/",
  };
  
  if (cookieHeader) {
    headers["Cookie"] = cookieHeader;
  }

  const authHeader = request.headers.get("authorization");
  if (authHeader) {
    headers["Authorization"] = authHeader;
  }

  // Read body for non-GET/HEAD requests
  let body: string | undefined;
  if (request.method !== "GET" && request.method !== "HEAD") {
    try {
      body = await request.text();
      console.log(`[PROXY] Request body: ${body}`);
    } catch (e) {
      console.log(`[PROXY] Failed to read body:`, e);
    }
  }

  const response = await fetch(url, {
    method: request.method,
    headers,
    body: body ?? undefined,
  });

  console.log(`[PROXY] Response: ${response.status} ${response.statusText}`);
  console.log(`[PROXY] Set-Cookie headers:`, response.headers.getSetCookie?.() || []);

  const responseHeaders = new Headers(response.headers);
  
  const setCookieHeaders = response.headers.getSetCookie?.() || [];
  const responseBody = await response.text();
  
  const nextResponse = new NextResponse(responseBody, {
    status: response.status,
    statusText: response.statusText,
    headers: responseHeaders,
  });

  setCookieHeaders.forEach((cookie) => {
    nextResponse.headers.append("Set-Cookie", cookie);
  });

  return nextResponse;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const pathStr = path.join("/");
  console.log(`[ROUTE] GET /api/dashboard/${pathStr}`);
  return proxyRequest(request, pathStr);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const pathStr = path.join("/");
  console.log(`[ROUTE] POST /api/dashboard/${pathStr}`);
  return proxyRequest(request, pathStr);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const pathStr = path.join("/");
  return proxyRequest(request, pathStr);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const pathStr = path.join("/");
  return proxyRequest(request, pathStr);
}

export async function OPTIONS(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const pathStr = path.join("/");
  return proxyRequest(request, pathStr);
}