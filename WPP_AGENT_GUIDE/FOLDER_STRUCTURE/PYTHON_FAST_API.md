# Python FastAPI Folder Structure

## Project Structure

```
potato-shop-api/
├── app/
│   ├── main.py                # FastAPI app instance
│   ├── config.py              # Settings, environment variables
│   ├── api/                   # API routes
│   │   ├── v1/
│   │   │   ├── dishes.py      # Dishes endpoints
│   │   │   ├── orders.py      # Orders endpoints
│   │   │   └── router.py      # Aggregates routes
│   ├── models/                # Database models (SQLAlchemy)
│   ├── schemas/               # Pydantic schemas (request/response)
│   ├── services/              # Business logic
│   ├── core/                  # Security, database, exceptions
│   └── utils/                 # Helper functions
├── tests/                     # Test suite
├── alembic/                   # Database migrations
├── .env.example
├── requirements.txt
└── README.md
```

## Key Conventions

**Core Files:**

- `main.py` = FastAPI instance, startup events
- `models/` = ORM models (database tables)
- `schemas/` = Pydantic models (API contracts)
- `services/` = Business logic layer

**Naming:**

- Files: `snake_case.py`
- Classes: `PascalCase`
- Functions: `snake_case`
- Constants: `UPPER_SNAKE_CASE`

**Routing Examples:**

```python
# app/api/v1/dishes.py
@router.get("/")                    → GET /api/v1/dishes
@router.get("/{dish_id}")           → GET /api/v1/dishes/{dish_id}
@router.post("/")                   → POST /api/v1/dishes
@router.put("/{dish_id}")           → PUT /api/v1/dishes/{dish_id}
```
