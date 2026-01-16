# RAG Application - Chat with your documents

## Project

- This is about RAG (Retrieval Augmented Generation).
- Not just RAG but an Isolated RAG, specific to user and its one of the documents not all.
- **Isolated RAG**: Uses `metadata.userId` and `metadata.fileId` for strict retrieval partitioning.
- **Search Index**: Ensure the MongoDB Atlas `vector_index` is configured to allow filtering on `userId` and `fileId`.
- **Worker**: The background worker handles heavy PDF processing and embedding to keep the main API responsive.

### Design

<img src="./RAG_Design.png" alt="RAG Flow" />

### Tech Stack

- Node.ts
- Express.ts
- MongoDB (Atlas)
- Groq API for Language Model (llama 3.1 8B)
- Cohere API for Embedding Model (embed-english-v3.0)
- LangChain
- Next.ts (React.ts)

### Setup

#### 1. Infrastructure

Run Valkey (Redis alternative) using Docker for BullMQ job management:

```bash
cd server
docker compose up -d
```

#### 2. Backend Setup

```bash
cd server
pnpm install
# Create .env file

# Setup Atlas Search Index (Required at once)
npx tsx src/scripts/setup_index.ts

# Start Server
pnpm dev

# Start Worker (In a separate terminal)
pnpm dev:ragworker
```

#### 3. Frontend Setup

```bash
cd client
pnpm install
# Create .env file
pnpm dev
```
