import { INITIAL_DESSERTS, type Dessert } from '../data/desserts';
import type { BookingRecord, BookingRequest } from '../types/order';
import type { Review, ReviewRequest } from '../types/review';

const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? 'https://jsonplaceholder.typicode.com';

interface RemotePost {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export function isAbortError(error: unknown): boolean {
  return (
    (error instanceof DOMException || error instanceof Error) &&
    error.name === 'AbortError'
  );
}

export async function fetchDesserts(signal?: AbortSignal): Promise<Dessert[]> {
  const response = await fetch(
    `${API_BASE_URL}/posts?_limit=${INITIAL_DESSERTS.length}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`Не вдалося завантажити каталог (код ${response.status}).`);
  }

  const posts = (await response.json()) as RemotePost[];

  if (posts.length === 0) {
    return [];
  }

  return INITIAL_DESSERTS.map((dessert, index) => ({
    ...dessert,
    externalId: posts[index]?.id ?? index + 1,
  }));
}

export async function fetchDessertById(
  id: string,
  signal?: AbortSignal
): Promise<Dessert | null> {
  const index = INITIAL_DESSERTS.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  const apiId = index + 1;
  const response = await fetch(`${API_BASE_URL}/posts/${apiId}`, { signal });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Не вдалося завантажити виріб (код ${response.status}).`);
  }

  const post = (await response.json()) as RemotePost;

  return {
    ...INITIAL_DESSERTS[index],
    externalId: post.id,
  };
}

export async function submitBooking(
  payload: BookingRequest,
  signal?: AbortSignal
): Promise<BookingRecord> {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok) {
    throw new Error(
      `Не вдалося надіслати замовлення (код ${response.status}). Спробуйте ще раз.`
    );
  }

  const created = (await response.json()) as { id: number };
  const suffix = String(Date.now()).slice(-4);

  return {
    id: `YB-${created.id}-${suffix}`,
    ...payload,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };
}

export async function submitReview(
  payload: ReviewRequest,
  signal?: AbortSignal
): Promise<Review> {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok) {
    throw new Error(
      `Не вдалося опублікувати відгук (код ${response.status}). Спробуйте ще раз.`
    );
  }

  const created = (await response.json()) as { id: number };
  const suffix = String(Date.now()).slice(-4);

  return {
    id: `REV-${created.id}-${suffix}`,
    authorName: payload.authorName,
    productTitle: payload.productTitle,
    rating: payload.rating,
    text: payload.text,
    source: 'website',
    createdAt: new Date().toISOString(),
  };
}
