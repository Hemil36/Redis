import { createClient } from 'redis';

const client = createClient({
  url: 'redis://localhost:6379'
});

client.on('error', (err) => {
  console.error('Redis Client Error', err);
});

export async function connectRedis() {
  if (!client.isReady) {
    await client.connect();
  }

  return client
}

export async function disconnectRedis() {
  if (client.isReady) {
    await client.quit();
  }
}

export default client;
