# TeamOS — Database Design

## 1. Database Technology

Primary Database: PostgreSQL
ORM: Prisma
Vector Extension: pgvector
Cache: Redis

PostgreSQL will store structured application data.
pgvector will support semantic search and RAG.

## 2. Database Architecture

TeamOS will use a relational database architecture.

The initial design will support:

- Multiple organizations.
- Multiple workspaces.
- Multiple users.
- Multiple projects.
- Multiple tasks.
- Task dependencies.
- Collaboration activities.
- AI-generated information.

## 3. Core Database Entities

### A. User

Stores user account information.

Fields:

- id
- name
- email
- passwordHash
- avatarUrl
- createdAt
- updatedAt

### B. Organization

Represents a tenant in the SaaS platform.

Fields:

- id
- name
- slug
- createdAt
- updatedAt

### C. OrganizationMember

Connects users with organizations.

Fields:

- id
- organizationId
- userId
- role
- joinedAt

### D. Workspace

Represents a collaborative workspace.

Fields:

- id
- organizationId
- name
- description
- createdAt
- updatedAt

### E. WorkspaceMember

Connects users with workspaces.

Fields:

- id
- workspaceId
- userId
- role
- joinedAt

### F. Project

Stores project information.

Fields:

- id
- workspaceId
- name
- description
- status
- startDate
- dueDate
- createdBy
- createdAt
- updatedAt

### G. Task

Stores individual project tasks.

Fields:

- id
- projectId
- title
- description
- status
- priority
- assigneeId
- createdBy
- dueDate
- createdAt
- updatedAt

### H. TaskDependency

Stores relationships between tasks.

Fields:

- id
- predecessorTaskId
- successorTaskId
- dependencyType
- createdAt

### I. Comment

Stores project and task discussions.

Fields:

- id
- taskId
- userId
- content
- createdAt
- updatedAt

### J. Meeting

Stores meeting information.

Fields:

- id
- workspaceId
- title
- transcript
- summary
- scheduledAt
- createdAt

### K. Document

Stores uploaded document metadata.

Fields:

- id
- workspaceId
- uploadedBy
- name
- storageKey
- mimeType
- createdAt

### L. DocumentChunk

Stores document segments for semantic retrieval.

Fields:

- id
- documentId
- content
- embedding
- chunkIndex
- createdAt

### M. AuditLog

Tracks important user and system activities.

Fields:

- id
- organizationId
- actorId
- action
- resourceType
- resourceId
- metadata
- createdAt

## 4. Entity Relationships

- One User can belong to multiple organizations.
- One Organization can have multiple members.
- One Organization can contain multiple workspaces.
- One Workspace can have multiple members.
- One Workspace can contain multiple projects.
- One Project can contain multiple tasks.
- One Task can have multiple comments.
- Tasks can depend on other tasks.
- One Workspace can contain multiple meetings.
- One Workspace can contain multiple documents.
- One Document can contain multiple document chunks.

## 5. Important Database Constraints

- User email must be unique.
- Organization slug must be unique.
- Organization membership must be unique per user.
- Workspace membership must be unique per user.
- Task dependencies must prevent self-dependencies.
- Duplicate task dependency relationships must be prevented.
- Foreign keys must maintain referential integrity.

## 6. Indexing Strategy

Initial indexes will cover:

- User email.
- Organization slug.
- Organization membership.
- Workspace organizationId.
- Project workspaceId.
- Task projectId.
- Task assigneeId.
- Task status.
- Task dueDate.
- Task dependency relationships.
- Document workspaceId.
- DocumentChunk documentId.
- AuditLog organizationId and createdAt.

Vector indexes will be introduced for semantic retrieval.

## 7. Multi-Tenant Data Isolation

- Every tenant-owned resource must be associated
  with its organization or workspace.
- Backend authorization must verify tenant access.
- Database queries must enforce tenant boundaries.
- Cross-tenant data access must be prevented.
- PostgreSQL Row-Level Security may be introduced
  as an additional security layer.

## 8. Data Security

- Passwords must be securely hashed.
- Sensitive information must not be stored unnecessarily.
- Database credentials must use environment variables.
- Database access must follow least-privilege principles.
- Audit logs must track sensitive operations.

## 9. Future Database Extensions

The database may later support:

- Notifications
- AI agent executions
- AI-generated action items
- Integration accounts
- OAuth credentials
- Event records
- Workflow executions
- Project health snapshots

These entities will be designed when their
respective modules are implemented.

## 10. Engineering Principles

- Use relational integrity.
- Avoid unnecessary data duplication.
- Use transactions for multi-step operations.
- Add indexes based on actual query patterns.
- Use migrations for schema changes.
- Test tenant isolation.
- Use soft deletion only where business requirements
  justify retaining deleted records.
