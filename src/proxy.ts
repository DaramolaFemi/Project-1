import { NextResponse, type NextRequest } from 'next/server';

const retiredHost = 'project-1-lac-phi.vercel.app';

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') ?? request.nextUrl.hostname)
    .toLowerCase()
    .split(':')[0];
  if (host === retiredHost || request.nextUrl.hostname === retiredHost) {
    return new NextResponse('This website address has been retired.', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }
  return NextResponse.next();
}
