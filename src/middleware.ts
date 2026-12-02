import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const basicAuth = req.headers.get('authorization');

  if (basicAuth && basicAuth.startsWith('Basic ')) {
    const authValue = basicAuth.split(' ')[1];
    if (authValue) {
      try {
        const decoded = atob(authValue);
        const colonIdx = decoded.indexOf(':');
        if (colonIdx !== -1) {
          const user = decoded.slice(0, colonIdx);
          const pwd = decoded.slice(colonIdx + 1);

          if (user === 'SkinMedic' && pwd === 'SkinMedic123@') {
            return NextResponse.next();
          }
        }
      } catch {
        // Invalid base64 header -> fall through to 401
      }
    }
  }

  return new NextResponse('Wymagane logowanie', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Secure Area"',
    },
  });
}

export const config = {
  matcher: '/:path*',
};
