import { jsonResponse, requireKV } from '../_lib/store.js';

const COOKIE_NAME = 'rahmah_cart_id';
const CART_PREFIX = 'rahmah-cart-v1:';
const CART_TTL_SECONDS = 30 * 24 * 60 * 60;

function readCookie(request, name) {
  const cookieHeader = request.headers.get('Cookie') || '';
  for (const item of cookieHeader.split(';')) {
    const [key, ...rest] = item.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return '';
}

function getOrCreateCartId(request) {
  const current = readCookie(request, COOKIE_NAME);
  if (/^[a-f0-9-]{36}$/i.test(current)) return { id: current, isNew: false };
  return { id: crypto.randomUUID(), isNew: true };
}

function cartCookie(request, cartId) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return `${COOKIE_NAME}=${cartId}; HttpOnly; Path=/api; Max-Age=${CART_TTL_SECONDS}; SameSite=Lax${secure}`;
}

function cleanCart(items) {
  if (!Array.isArray(items)) return null;
  if (items.length > 30) return null;
  const result = [];
  for (const item of items) {
    const productId = String(item?.productId || '').trim().slice(0, 80);
    const color = String(item?.color || '').trim().slice(0, 80);
    const size = String(item?.size || '').trim().slice(0, 80);
    const name = String(item?.name || '').trim().slice(0, 180);
    const image = String(item?.image || '').trim().slice(0, 500);
    const qty = Math.floor(Number(item?.qty));
    const price = Math.max(0, Math.min(10000000, Number(item?.price) || 0));
    if (!productId || !Number.isInteger(qty) || qty < 1 || qty > 99) return null;
    result.push({ productId, name, image, color, size, price, qty });
  }
  return result;
}

export async function onRequestGet({ request, env }) {
  try {
    const kv = requireKV(env);
    const { id, isNew } = getOrCreateCartId(request);
    const items = await kv.get(`${CART_PREFIX}${id}`, 'json') || [];
    return jsonResponse({ ok: true, items: Array.isArray(items) ? items : [] }, 200,
      isNew ? { 'Set-Cookie': cartCookie(request, id) } : {});
  } catch (error) {
    return jsonResponse({ ok: false, code: error?.code || 'CART_STORAGE_ERROR', message: 'Cloudflare Storage থেকে কার্ট পাওয়া যায়নি।' },
      error?.code === 'KV_NOT_CONFIGURED' ? 503 : 500);
  }
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch (_) {
    return jsonResponse({ ok: false, code: 'INVALID_CART', message: 'কার্টের তথ্য সঠিক নয়।' }, 400);
  }
  const items = cleanCart(body?.items);
  if (!items) {
    return jsonResponse({ ok: false, code: 'INVALID_CART', message: 'কার্টের তথ্য সঠিক নয়।' }, 400);
  }
  try {
    const kv = requireKV(env);
    const { id, isNew } = getOrCreateCartId(request);
    await kv.put(`${CART_PREFIX}${id}`, JSON.stringify(items), { expirationTtl: CART_TTL_SECONDS });
    return jsonResponse({ ok: true, saved: true }, 200,
      isNew ? { 'Set-Cookie': cartCookie(request, id) } : {});
  } catch (error) {
    return jsonResponse({ ok: false, code: error?.code || 'CART_STORAGE_ERROR', message: 'Cloudflare Storage-এ কার্ট সেভ করা যায়নি।' },
      error?.code === 'KV_NOT_CONFIGURED' ? 503 : 500);
  }
}
