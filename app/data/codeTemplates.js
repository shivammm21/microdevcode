/**
 * codeTemplates.js
 * Controller / Service / Repository starter code for every problem
 * across the four primary backend frameworks.
 *
 * Structure:
 *   templates[problemId][frameworkId][file] = "code string"
 */

const templates = {

    // ─────────────────────────────────────────────────────────────
    // 1. OTP Verification Service
    // ─────────────────────────────────────────────────────────────
    1: {
        express: {
            controller:
                `// otp.controller.js
const router = require('express').Router();
const OtpService = require('./otp.service');

router.post('/request', async (req, res, next) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: 'phone required' });
    res.json(await OtpService.requestOtp(phone));
  } catch (e) { next(e); }
});

router.post('/verify', async (req, res, next) => {
  try {
    const { requestId, otp } = req.body;
    // TODO: call OtpService.verifyOtp and return result
    res.json({ verified: false });
  } catch (e) { next(e); }
});

module.exports = router;`,

            service:
                `// otp.service.js
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const OtpRepo = require('./otp.repository');

const TTL = 300, MAX_ATTEMPTS = 3;

class OtpService {
  static async requestOtp(phone) {
    const otp = crypto.randomInt(100_000, 999_999).toString();
    const requestId = uuidv4();
    await OtpRepo.save(requestId, otp, TTL);
    return { requestId, expiresIn: TTL };
  }

  static async verifyOtp(requestId, otp) {
    const record = await OtpRepo.get(requestId);
    if (!record) throw Object.assign(new Error('Expired'), { status: 404 });
    if (record.attempts >= MAX_ATTEMPTS) throw Object.assign(new Error('Too many attempts'), { status: 429 });
    if (record.otp !== otp) { await OtpRepo.incrementAttempts(requestId); return { verified: false }; }
    await OtpRepo.delete(requestId);
    return { verified: true };
  }
}

module.exports = OtpService;`,

            repository:
                `// otp.repository.js
const redis = require('redis');
const client = redis.createClient({ url: process.env.REDIS_URL });
client.connect();

const K  = id => \`otp:\${id}\`;
const KA = id => \`otp:attempts:\${id}\`;

class OtpRepository {
  static async save(id, otp, ttl) {
    await client.set(K(id), otp, { EX: ttl });
    await client.set(KA(id), '0', { EX: ttl });
  }
  static async get(id) {
    const [otp, attempts] = await Promise.all([client.get(K(id)), client.get(KA(id))]);
    return otp ? { otp, attempts: +attempts } : null;
  }
  static async incrementAttempts(id) { await client.incr(KA(id)); }
  static async delete(id) { await client.del(K(id)); await client.del(KA(id)); }
}

module.exports = OtpRepository;`,
        },

        fastapi: {
            controller:
                `# otp_router.py
from fastapi import APIRouter, HTTPException
from .otp_service import OtpService
from pydantic import BaseModel

router = APIRouter(prefix="/otp")

class RequestBody(BaseModel):
    phone: str

class VerifyBody(BaseModel):
    request_id: str
    otp: str

@router.post("/request")
async def request_otp(body: RequestBody):
    return await OtpService.request_otp(body.phone)

@router.post("/verify")
async def verify_otp(body: VerifyBody):
    # TODO: call OtpService.verify_otp and return result
    return {"verified": False}`,

            service:
                `# otp_service.py
import secrets, uuid
from .otp_repository import OtpRepository

TTL = 300
MAX_ATTEMPTS = 3

class OtpService:
    @staticmethod
    async def request_otp(phone: str) -> dict:
        otp = str(secrets.randbelow(900_000) + 100_000)
        request_id = str(uuid.uuid4())
        await OtpRepository.save(request_id, otp, TTL)
        return {"requestId": request_id, "expiresIn": TTL}

    @staticmethod
    async def verify_otp(request_id: str, otp: str) -> dict:
        record = await OtpRepository.get(request_id)
        if not record:
            raise HTTPException(status_code=404, detail="OTP expired")
        if record["attempts"] >= MAX_ATTEMPTS:
            raise HTTPException(status_code=429, detail="Too many attempts")
        if record["otp"] != otp:
            await OtpRepository.increment_attempts(request_id)
            return {"verified": False}
        await OtpRepository.delete(request_id)
        return {"verified": True}`,

            repository:
                `# otp_repository.py
import aioredis, os

redis = aioredis.from_url(os.getenv("REDIS_URL", "redis://localhost"))

class OtpRepository:
    @staticmethod
    async def save(request_id: str, otp: str, ttl: int):
        await redis.set(f"otp:{request_id}", otp, ex=ttl)
        await redis.set(f"otp:attempts:{request_id}", 0, ex=ttl)

    @staticmethod
    async def get(request_id: str):
        otp = await redis.get(f"otp:{request_id}")
        if not otp: return None
        attempts = await redis.get(f"otp:attempts:{request_id}")
        return {"otp": otp.decode(), "attempts": int(attempts or 0)}

    @staticmethod
    async def increment_attempts(request_id: str):
        await redis.incr(f"otp:attempts:{request_id}")

    @staticmethod
    async def delete(request_id: str):
        await redis.delete(f"otp:{request_id}", f"otp:attempts:{request_id}")`,
        },

        spring: {
            controller:
                `// OtpController.java
@RestController
@RequestMapping("/otp")
@RequiredArgsConstructor
public class OtpController {
    private final OtpService otpService;

    @PostMapping("/request")
    public ResponseEntity<OtpResponse> requestOtp(@RequestBody @Valid OtpRequest body) {
        return ResponseEntity.ok(otpService.requestOtp(body.getPhone()));
    }

    @PostMapping("/verify")
    public ResponseEntity<VerifyResponse> verifyOtp(@RequestBody @Valid VerifyRequest body) {
        // TODO: call otpService.verifyOtp and return result
        return ResponseEntity.ok(new VerifyResponse(false));
    }
}`,

            service:
                `// OtpService.java
@Service
@RequiredArgsConstructor
public class OtpService {
    private final OtpRepository otpRepository;
    private static final int TTL = 300;
    private static final int MAX_ATTEMPTS = 3;

    public OtpResponse requestOtp(String phone) {
        String otp = String.format("%06d", new Random().nextInt(900_000) + 100_000);
        String requestId = UUID.randomUUID().toString();
        otpRepository.save(requestId, otp, TTL);
        return new OtpResponse(requestId, TTL);
    }

    public VerifyResponse verifyOtp(String requestId, String otp) {
        OtpRecord record = otpRepository.find(requestId)
            .orElseThrow(() -> new NotFoundException("OTP expired"));
        if (record.getAttempts() >= MAX_ATTEMPTS)
            throw new TooManyAttemptsException();
        if (!record.getOtp().equals(otp)) {
            otpRepository.incrementAttempts(requestId);
            return new VerifyResponse(false);
        }
        otpRepository.delete(requestId);
        return new VerifyResponse(true);
    }
}`,

            repository:
                `// OtpRepository.java
@Repository
@RequiredArgsConstructor
public class OtpRepository {
    private final StringRedisTemplate redis;

    public void save(String id, String otp, int ttl) {
        redis.opsForValue().set("otp:" + id, otp, Duration.ofSeconds(ttl));
        redis.opsForValue().set("otp:attempts:" + id, "0", Duration.ofSeconds(ttl));
    }

    public Optional<OtpRecord> find(String id) {
        String otp = redis.opsForValue().get("otp:" + id);
        if (otp == null) return Optional.empty();
        int attempts = Integer.parseInt(
            Optional.ofNullable(redis.opsForValue().get("otp:attempts:" + id)).orElse("0"));
        return Optional.of(new OtpRecord(otp, attempts));
    }

    public void incrementAttempts(String id) {
        redis.opsForValue().increment("otp:attempts:" + id);
    }

    public void delete(String id) {
        redis.delete(List.of("otp:" + id, "otp:attempts:" + id));
    }
}`,
        },

        gin: {
            controller:
                `// otp_controller.go
package controller

import (
    "net/http"
    "github.com/gin-gonic/gin"
    "myapp/service"
)

func RequestOtp(c *gin.Context) {
    var body struct { Phone string \`json:"phone" binding:"required"\` }
    if err := c.ShouldBindJSON(&body); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()}); return
    }
    res, err := service.RequestOtp(c, body.Phone)
    if err != nil { c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()}); return }
    c.JSON(http.StatusOK, res)
}

func VerifyOtp(c *gin.Context) {
    var body struct {
        RequestId string \`json:"requestId" binding:"required"\`
        Otp       string \`json:"otp" binding:"required"\`
    }
    if err := c.ShouldBindJSON(&body); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()}); return
    }
    // TODO: call service.VerifyOtp and return result
    c.JSON(http.StatusOK, gin.H{"verified": false})
}`,

            service:
                `// otp_service.go
package service

import (
    "context"
    "crypto/rand"
    "fmt"
    "math/big"
    "github.com/google/uuid"
    "myapp/repository"
)

const TTL = 300
const MaxAttempts = 3

func RequestOtp(ctx context.Context, phone string) (map[string]interface{}, error) {
    n, _ := rand.Int(rand.Reader, big.NewInt(900_000))
    otp := fmt.Sprintf("%06d", n.Int64()+100_000)
    requestId := uuid.New().String()
    if err := repository.SaveOtp(ctx, requestId, otp, TTL); err != nil { return nil, err }
    return map[string]interface{}{"requestId": requestId, "expiresIn": TTL}, nil
}

func VerifyOtp(ctx context.Context, requestId, otp string) (map[string]interface{}, error) {
    record, err := repository.GetOtp(ctx, requestId)
    if err != nil || record == nil { return nil, fmt.Errorf("otp expired") }
    if record.Attempts >= MaxAttempts { return nil, fmt.Errorf("too many attempts") }
    if record.Otp != otp { repository.IncrAttempts(ctx, requestId); return map[string]interface{}{"verified": false}, nil }
    repository.DeleteOtp(ctx, requestId)
    return map[string]interface{}{"verified": true}, nil
}`,

            repository:
                `// otp_repository.go
package repository

import (
    "context"
    "fmt"
    "time"
    "github.com/redis/go-redis/v9"
)

var rdb *redis.Client

func SaveOtp(ctx context.Context, id, otp string, ttl int) error {
    pipe := rdb.Pipeline()
    pipe.Set(ctx, fmt.Sprintf("otp:%s", id), otp, time.Duration(ttl)*time.Second)
    pipe.Set(ctx, fmt.Sprintf("otp:attempts:%s", id), 0, time.Duration(ttl)*time.Second)
    _, err := pipe.Exec(ctx)
    return err
}

func GetOtp(ctx context.Context, id string) (*OtpRecord, error) {
    otp, err := rdb.Get(ctx, fmt.Sprintf("otp:%s", id)).Result()
    if err == redis.Nil { return nil, nil }
    if err != nil { return nil, err }
    attempts, _ := rdb.Get(ctx, fmt.Sprintf("otp:attempts:%s", id)).Int()
    return &OtpRecord{Otp: otp, Attempts: attempts}, nil
}

func IncrAttempts(ctx context.Context, id string) {
    rdb.Incr(ctx, fmt.Sprintf("otp:attempts:%s", id))
}

func DeleteOtp(ctx context.Context, id string) {
    rdb.Del(ctx, fmt.Sprintf("otp:%s", id), fmt.Sprintf("otp:attempts:%s", id))
}`,
        },
    },

    // ─────────────────────────────────────────────────────────────
    // 2–20: Stub templates (same pattern, problem-specific names)
    // ─────────────────────────────────────────────────────────────
};

// For problems 2-20 generate consistent stubs
const PROBLEM_META = {
    2: { name: "url", className: "Url", route: "/shorten", lang: "URL Shortener" },
    3: { name: "ratelimit", className: "RateLimit", route: "/api", lang: "Rate Limiter" },
    4: { name: "user", className: "User", route: "/users", lang: "User API" },
    5: { name: "auth", className: "Auth", route: "/auth/login", lang: "JWT Auth" },
    6: { name: "job", className: "Job", route: "/jobs", lang: "Task Queue" },
    7: { name: "chat", className: "Chat", route: "/chat", lang: "Chat Server" },
    8: { name: "file", className: "File", route: "/files", lang: "File Upload" },
    9: { name: "score", className: "Score", route: "/scores", lang: "Leaderboard" },
    10: { name: "payment", className: "Payment", route: "/payments", lang: "Payment API" },
    11: { name: "order", className: "Order", route: "/orders", lang: "Order System" },
    12: { name: "node", className: "Node", route: "/nodes", lang: "Load Balancer" },
    13: { name: "cache", className: "Cache", route: "/cache", lang: "Cache Layer" },
    14: { name: "gateway", className: "Gateway", route: "/gateway", lang: "API Gateway" },
    15: { name: "search", className: "Search", route: "/suggest", lang: "Autocomplete" },
    16: { name: "tenant", className: "Tenant", route: "/tenants", lang: "Multi-Tenant Auth" },
    17: { name: "profile", className: "Profile", route: "/users", lang: "Latency Optimisation" },
    18: { name: "webhook", className: "Webhook", route: "/webhooks", lang: "Webhook Delivery" },
    19: { name: "account", className: "Account", route: "/accounts", lang: "CQRS EventSourcing" },
    20: { name: "health", className: "Health", route: "/health", lang: "Health Checks" },
};

for (const [id, m] of Object.entries(PROBLEM_META)) {
    templates[+id] = {
        express: {
            controller:
                `// ${m.name}.controller.js
const router = require('express').Router();
const ${m.className}Service = require('./${m.name}.service');

// TODO: Define your ${m.lang} routes here
// Example:
// router.post('/', async (req, res, next) => {
//   try {
//     const result = await ${m.className}Service.create(req.body);
//     res.status(201).json(result);
//   } catch (e) { next(e); }
// });

module.exports = router;`,

            service:
                `// ${m.name}.service.js
const ${m.className}Repo = require('./${m.name}.repository');

class ${m.className}Service {
  // TODO: Implement your business logic here

  static async create(data) {
    // Validate → process → delegate to repository
    return await ${m.className}Repo.save(data);
  }

  static async findById(id) {
    const result = await ${m.className}Repo.findById(id);
    if (!result) throw Object.assign(new Error('Not found'), { status: 404 });
    return result;
  }
}

module.exports = ${m.className}Service;`,

            repository:
                `// ${m.name}.repository.js
const redis = require('redis');
const { pool } = require('../db'); // PostgreSQL pool

const client = redis.createClient({ url: process.env.REDIS_URL });
client.connect();

class ${m.className}Repository {
  static async save(data) {
    // TODO: Insert into DB and cache in Redis
    const { rows } = await pool.query(
      'INSERT INTO ${m.name}s (...) VALUES (...) RETURNING *',
      [/* values */]
    );
    await client.setEx(\`${m.name}:\${rows[0].id}\`, 60, JSON.stringify(rows[0]));
    return rows[0];
  }

  static async findById(id) {
    // Cache-aside pattern
    const cached = await client.get(\`${m.name}:\${id}\`);
    if (cached) return JSON.parse(cached);
    const { rows } = await pool.query('SELECT * FROM ${m.name}s WHERE id = $1', [id]);
    if (rows[0]) await client.setEx(\`${m.name}:\${id}\`, 60, JSON.stringify(rows[0]));
    return rows[0] || null;
  }
}

module.exports = ${m.className}Repository;`,
        },

        fastapi: {
            controller:
                `# ${m.name}_router.py
from fastapi import APIRouter
from .${m.name}_service import ${m.className}Service

router = APIRouter(prefix="${m.route}")

# TODO: Define your ${m.lang} endpoints here
# Example:
# @router.post("/")
# async def create(body: ${m.className}Body):
#     return await ${m.className}Service.create(body)`,

            service:
                `# ${m.name}_service.py
from .${m.name}_repository import ${m.className}Repository

class ${m.className}Service:
    @staticmethod
    async def create(data) -> dict:
        # TODO: Business logic → delegate to repository
        return await ${m.className}Repository.save(data)

    @staticmethod
    async def find_by_id(id: str) -> dict:
        result = await ${m.className}Repository.find_by_id(id)
        if not result:
            raise HTTPException(status_code=404)
        return result`,

            repository:
                `# ${m.name}_repository.py
import aioredis, os
from databases import Database

db = Database(os.getenv("DATABASE_URL"))
redis = aioredis.from_url(os.getenv("REDIS_URL", "redis://localhost"))

class ${m.className}Repository:
    @staticmethod
    async def save(data: dict) -> dict:
        # TODO: Insert into DB + cache in Redis
        query = "INSERT INTO ${m.name}s (...) VALUES (...) RETURNING *"
        row = await db.fetch_one(query=query, values=data)
        await redis.setex(f"${m.name}:{row['id']}", 60, str(dict(row)))
        return dict(row)

    @staticmethod
    async def find_by_id(id: str) -> dict:
        cached = await redis.get(f"${m.name}:{id}")
        if cached: return eval(cached)
        row = await db.fetch_one("SELECT * FROM ${m.name}s WHERE id = :id", {"id": id})
        return dict(row) if row else None`,
        },

        spring: {
            controller:
                `// ${m.className}Controller.java
@RestController
@RequestMapping("${m.route}")
@RequiredArgsConstructor
public class ${m.className}Controller {
    private final ${m.className}Service ${m.name}Service;

    // TODO: Define your ${m.lang} endpoints here
    // Example:
    // @PostMapping
    // public ResponseEntity<?> create(@RequestBody @Valid ${m.className}Request body) {
    //     return ResponseEntity.status(201).body(${m.name}Service.create(body));
    // }
}`,

            service:
                `// ${m.className}Service.java
@Service
@RequiredArgsConstructor
public class ${m.className}Service {
    private final ${m.className}Repository ${m.name}Repository;

    public ${m.className}Response create(${m.className}Request request) {
        // TODO: Business logic here
        return ${m.name}Repository.save(request.toEntity());
    }

    public ${m.className}Response findById(String id) {
        return ${m.name}Repository.findById(id)
            .orElseThrow(() -> new NotFoundException(id));
    }
}`,

            repository:
                `// ${m.className}Repository.java
@Repository
@RequiredArgsConstructor
public class ${m.className}Repository {
    private final JpaRepository<${m.className}Entity, String> jpa;
    private final StringRedisTemplate redis;
    private static final int TTL = 60;

    public ${m.className}Response save(${m.className}Entity entity) {
        // TODO: persist + cache
        var saved = jpa.save(entity);
        redis.opsForValue().set("${m.name}:" + saved.getId(),
            saved.toString(), Duration.ofSeconds(TTL));
        return ${m.className}Response.from(saved);
    }

    public Optional<${m.className}Response> findById(String id) {
        var cached = redis.opsForValue().get("${m.name}:" + id);
        if (cached != null) return Optional.of(/* deserialise */ null);
        return jpa.findById(id).map(${m.className}Response::from);
    }
}`,
        },

        gin: {
            controller:
                `// ${m.name}_controller.go
package controller

import (
    "net/http"
    "github.com/gin-gonic/gin"
    "myapp/service"
)

// TODO: Implement ${m.lang} handlers

func Create${m.className}(c *gin.Context) {
    // TODO: bind body → call service → return response
    c.JSON(http.StatusOK, gin.H{"status": "ok"})
}

func Get${m.className}(c *gin.Context) {
    id := c.Param("id")
    result, err := service.Get${m.className}(c, id)
    if err != nil { c.JSON(http.StatusNotFound, gin.H{"error": "not found"}); return }
    c.JSON(http.StatusOK, result)
}`,

            service:
                `// ${m.name}_service.go
package service

import (
    "context"
    "myapp/repository"
)

func Create${m.className}(ctx context.Context, data map[string]interface{}) (interface{}, error) {
    // TODO: Business logic here
    return repository.Save${m.className}(ctx, data)
}

func Get${m.className}(ctx context.Context, id string) (interface{}, error) {
    result, err := repository.Find${m.className}(ctx, id)
    if err != nil || result == nil { return nil, fmt.Errorf("not found") }
    return result, nil
}`,

            repository:
                `// ${m.name}_repository.go
package repository

import (
    "context"
    "encoding/json"
    "fmt"
    "time"
    "github.com/redis/go-redis/v9"
    "gorm.io/gorm"
)

func Save${m.className}(ctx context.Context, data map[string]interface{}) (interface{}, error) {
    // TODO: insert into DB + cache in Redis
    return data, nil
}

func Find${m.className}(ctx context.Context, id string) (interface{}, error) {
    cached, err := rdb.Get(ctx, fmt.Sprintf("${m.name}:%s", id)).Result()
    if err == nil {
        var result map[string]interface{}
        json.Unmarshal([]byte(cached), &result)
        return result, nil
    }
    // DB fallback: TODO query DB
    return nil, gorm.ErrRecordNotFound
}`,
        },
    };
}

module.exports = templates;
