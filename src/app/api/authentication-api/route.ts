import {} from 'next/server';

export async function POST() {
  return new Response('Authentication POST route reached', { status: 200 });
}
