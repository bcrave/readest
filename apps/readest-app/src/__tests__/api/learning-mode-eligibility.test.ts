import { beforeEach, describe, expect, it, vi } from 'vitest';

const validateUserAndToken = vi.hoisted(() => vi.fn());

vi.mock('@/utils/access', () => ({
  validateUserAndToken,
}));

import { GET } from '@/app/api/learning/eligibility/route';

describe('GET /api/learning/eligibility', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env['LEARNING_MODE_ALLOWED_USER_IDS'] = 'allowed-user, another-user';
  });

  it('rejects an unauthenticated request', async () => {
    validateUserAndToken.mockResolvedValue({});

    const response = await GET(
      new Request('http://localhost/api/learning/eligibility', {
        headers: { Authorization: 'Bearer invalid-token' },
      }),
    );

    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toEqual({
      eligible: false,
      code: 'not_authenticated',
    });
  });

  it('allows an authenticated learner on the server-controlled allowlist', async () => {
    validateUserAndToken.mockResolvedValue({
      user: { id: 'allowed-user' },
      token: 'valid-token',
    });

    const response = await GET(
      new Request('http://localhost/api/learning/eligibility', {
        headers: { Authorization: 'Bearer valid-token' },
      }),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ eligible: true });
  });

  it('denies an authenticated learner outside the allowlist', async () => {
    validateUserAndToken.mockResolvedValue({
      user: { id: 'other-user' },
      token: 'valid-token',
    });

    const response = await GET(
      new Request('http://localhost/api/learning/eligibility', {
        headers: { Authorization: 'Bearer valid-token' },
      }),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      eligible: false,
      code: 'beta_unavailable',
    });
  });
});
