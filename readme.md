# POC: Redis Fixed-Window Rate Limiter

This system implements a distinct **rate-limiting strategy** designed to throttle traffic based on specific **IP Address** and **API Route** combinations. 


## 1.  Key Design

The system isolates request counters by generating **unique keys** for every user/endpoint pair.

**Key Pattern** : ip_address:api_route

## 2. Operational Workflow

The logic relies on Redis’s **atomic increment** capabilities to handle concurrency safely.

### Step-by-step Flow

1. **Incoming Request**  
   - A client sends a request to a specific route.

2. **Atomic Increment**  
    - If the key does not exist, Redis initializes it to `0` and then increments it to `1`.

3. **TTL Initialization (Fixed Window Start)**  
- If the returned value is `1`, this indicates the start of a new window.
- The system immediately sets an expiration:


4. **Limit Check**
- **Value ≤ Limit** → Request is **allowed**
- **Value > Limit** → Request is **blocked** (` Too Many Requests`) until the key expires

Redis automatically deletes the key once the TTL expires, starting a fresh window on the next request.


## 4. Assumptions & Constraints


- **Environment**  
    - Local Redis instance  

- **Trade-off**  
    - A client can consume the **full limit** at the end of Window A and again at the start of Window B, briefly doubling the effective rate.
