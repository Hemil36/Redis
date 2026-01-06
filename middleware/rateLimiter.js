import { connectRedis } from "../config/redis.js";

class RateLimiter {

    constructor(limit = 100, windowSize = 60) {
        this.limit = limit;
        this.windowSize = windowSize;
    }

    async AllowRequest(ip_address, apiRoute) {
        const client = await connectRedis();
        const key = `${ip_address}:${apiRoute}`;

        const count = await client.incr(key);

        if (count === 1) {
            await client.expire(key, this.windowSize);
        }
        
        if (count > this.limit) {
            return false; // Rate limit exceeded
        }
        return true; // Within rate limit

    }   

    async redisDisconnect() {
        const client = await connectRedis();
        await client.quit();
    }
}

export default RateLimiter;