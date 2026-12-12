import {
  createSessionToken,
  sessionCookie
} from '../_lib/auth.js';
import { jsonResponse } from '../_lib/store.js';

const encoder = new TextEncoder();

function constantTimeStringEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const left = encoder.encode(a);
  const right = encoder.encode(b);
  let diff = left.length ^ right.length;
  const length = Math.max(left.length, right.length);
  for (let i = 0; i < length; i++) diff |= (left[i] || 0) ^ (right[i] || 0);
  return diff === 0;
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch (_) {
    return jsonResponse({ ok: false, code: 'INVALID_REQUEST', message: 'লগইন অনুরোধ সঠিক নয়।' }, 400);
  }

  const password = typeof body?.password === 'string' ? body.password : '';
  if (!password) {
    return jsonResponse({ ok: false, code: 'PASSWORD_REQUIRED', message: 'এডমিন পাসওয়ার্ড লিখুন।' }, 400);
  }

  const passwordOne = typeof env?.ADMIN_PASSWORD_1 === 'string' ? env.ADMIN_PASSWORD_1 : '';
  const passwordTwo = typeof env?.ADMIN_PASSWORD_2 === 'string' ? env.ADMIN_PASSWORD_2 : '';
  const sessionSecret = typeof env?.ADMIN_SESSION_SECRET === 'string' ? env.ADMIN_SESSION_SECRET : '';

  if (!passwordOne || !passwordTwo || sessionSecret.length < 32) {
    const requestId = request.headers.get('cf-ray') || 'unavailable';
    console.error('Rahmah Shop admin secrets are not configured.', { requestId });
    return jsonResponse({
      ok: false,
      code: 'ADMIN_SECRETS_NOT_CONFIGURED',
      message: 'এডমিন লগইন সেটিংস সার্ভারে পাওয়া যায়নি। Cloudflare deployment configuration পরীক্ষা করুন।',
      requestId
    }, 503);
  }

  const matchesFirst = constantTimeStringEqual(password, passwordOne);
  const matchesSecond = constantTimeStringEqual(password, passwordTwo);
  if (!(matchesFirst | matchesSecond)) {
    return jsonResponse({ ok: false, code: 'INVALID_PASSWORD', message: 'এডমিন পাসওয়ার্ড সঠিক নয়।' }, 401);
  }

  try {
    const token = await createSessionToken(sessionSecret);
    return jsonResponse({ ok: true, authenticated: true, message: 'লগইন সফল হয়েছে।' }, 200, {
      'Set-Cookie': sessionCookie(request, token)
    });
  } catch (error) {
    const requestId = request.headers.get('cf-ray') || 'unavailable';
    console.error('Rahmah Shop admin-login failed:', {
      requestId,
      name: error?.name || 'Error',
      message: error?.message || String(error),
      stack: error?.stack || ''
    });
    return jsonResponse({
      ok: false,
      code: 'ADMIN_LOGIN_FAILED',
      message: 'সার্ভার নিরাপদ লগইন সম্পন্ন করতে পারেনি।',
      requestId
    }, 500);
  }
}
