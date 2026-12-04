import { test, expect } from '@playwright/test';

const API = 'https://jsonplaceholder.typicode.com';

test('GET - успешное получение поста', async ({ request }) => {
    const response = await request.get(`${API}/posts/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.title).toEqual(expect.any(String));
});

test('GET - неуспешное получение поста', async ({ request }) => {
    const response = await request.get(`${API}/posts/9999`);

    expect(response.status()).toBe(404);
});

test('POST - создание поста', async ({ request }) => {
    const newPost = { title: 'foo', body: 'bar', userId: 2 };
    const response = await request.post(`${API}/posts`, {
      data: newPost,
    });
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject(newPost);
    expect(body.id).toEqual(expect.any(Number));
});