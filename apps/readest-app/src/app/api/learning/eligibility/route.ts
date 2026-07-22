import { NextResponse } from 'next/server';

import { validateUserAndToken } from '@/utils/access';

const getAllowedUserIds = (): Set<string> =>
  new Set(
    (process.env['LEARNING_MODE_ALLOWED_USER_IDS'] ?? '')
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean),
  );

export async function GET(request: Request) {
  const { user, token } = await validateUserAndToken(request.headers.get('authorization'));
  if (!user || !token) {
    return NextResponse.json({ eligible: false, code: 'not_authenticated' }, { status: 401 });
  }

  if (!getAllowedUserIds().has(user.id)) {
    return NextResponse.json({ eligible: false, code: 'beta_unavailable' });
  }

  return NextResponse.json({ eligible: true });
}
