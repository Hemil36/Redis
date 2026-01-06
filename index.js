//Driver Function
import RateLimiter from './middleware/rateLimiter.js';

async function testRateLimiter() {
    const apiRoute = '/api/data';
    const ip ='0.0.0.0'    
    const limit = 5; 
    const windowSize = 6; 
    const rateLimiter = new RateLimiter(limit, windowSize);
    for (let i = 1; i <= 20; i++) {
        
        if(i==8){
            async function delay(ms) {
                return new Promise(resolve => setTimeout(resolve, ms));
            }
            await delay((windowSize) * 1000);
        }
        const allowed = await rateLimiter.AllowRequest(ip, apiRoute);
        if (allowed) {
            console.log(`Request ${i}: Allowed | Time ${new Date().toISOString()}`);
        } else {
            console.log(`Request ${i}: Rate limit exceeded | Time ${new Date().toISOString()}`);
        }

    }

    
    await rateLimiter.redisDisconnect();
    
}

testRateLimiter();
