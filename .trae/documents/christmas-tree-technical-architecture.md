## 1. Architecture design

```mermaid
graph TD
  A[User Browser] --> B[Next.js Frontend]
  B --> C[Supabase Client]
  C --> D[Supabase Auth]
  C --> E[Supabase Database]
  C --> F[Supabase Storage]

  subgraph "Frontend Layer"
      B
  end

  subgraph "Backend Services"
      D
      E
      F
  end
```

## 2. Technology Description
- Frontend: Next.js@14 (App Router) + Tailwind CSS@3
- Initialization Tool: create-next-app
- Backend: Supabase (BaaS)
- Database: Supabase PostgreSQL

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| / | 홈페이지, 이름 입력 및 트리 생성 |
| /t/[id] | 트리 페이지, 오너먼트 표시 및 메시지 추가 |

## 4. API definitions

### 4.1 Tree Management
```
POST /api/trees
```

Request:
| Param Name| Param Type  | isRequired  | Description |
|-----------|-------------|-------------|-------------|
| name  | string      | true        | 트리 소유자 이름 |

Response:
| Param Name| Param Type  | Description |
|-----------|-------------|-------------|
| id    | string     | 트리 고유 ID |
| share_url | string   | 공유 가능한 링크 |

### 4.2 Ornament Management
```
POST /api/trees/[id]/ornaments
```

Request:
| Param Name| Param Type  | isRequired  | Description |
|-----------|-------------|-------------|-------------|
| ornament_type | integer | true | 오너먼트 타입 (1-10) |
| message | string | true | 메시지 내용 (최대 60자) |

Response:
| Param Name| Param Type  | Description |
|-----------|-------------|-------------|
| id | string | 오너먼트 ID |
| created_at | timestamp | 생성 시간 |

```
GET /api/trees/[id]/ornaments
```

Response:
| Param Name| Param Type  | Description |
|-----------|-------------|-------------|
| ornaments | array | 오너먼트 목록 (id, type, message, position) |

## 5. Data model

### 5.1 Database Schema
```mermaid
erDiagram
  TREES ||--o{ ORNAMENTS : contains

  TREES {
      uuid id PK
      string name
      timestamp created_at
  }
  
  ORNAMENTS {
      uuid id PK
      uuid tree_id FK
      integer ornament_type
      string message
      timestamp created_at
  }
```

### 5.2 Data Definition Language
Trees Table
```sql
CREATE TABLE trees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Grant permissions
GRANT SELECT ON trees TO anon;
GRANT ALL PRIVILEGES ON trees TO authenticated;
```

Ornaments Table
```sql
CREATE TABLE ornaments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tree_id UUID REFERENCES trees(id) ON DELETE CASCADE,
    ornament_type INTEGER CHECK (ornament_type BETWEEN 1 AND 10),
    message VARCHAR(60) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Grant permissions
GRANT SELECT ON ornaments TO anon;
GRANT ALL PRIVILEGES ON ornaments TO authenticated;

-- Create indexes
CREATE INDEX idx_ornaments_tree_id ON ornaments(tree_id);
CREATE INDEX idx_ornaments_created_at ON ornaments(created_at);
```

### 5.3 Row Level Security (RLS)
```sql
-- Trees table policies
ALTER TABLE trees ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view trees" ON trees
    FOR SELECT USING (true);

CREATE POLICY "Anyone can create trees" ON trees
    FOR INSERT WITH CHECK (true);

-- Ornaments table policies
ALTER TABLE ornaments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view ornaments" ON ornaments
    FOR SELECT USING (true);

CREATE POLICY "Anyone can create ornaments" ON ornaments
    FOR INSERT WITH CHECK (
        (SELECT COUNT(*) FROM ornaments WHERE tree_id = NEW.tree_id) < 20
    );
```