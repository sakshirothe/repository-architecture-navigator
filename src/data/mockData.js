export const repoOverview = {
  name: "ecommerce-api",
  language: "Python",
  totalFiles: 128,
  totalModules: 22,
  entryPoint: "app.py",
  lastUpdated: "2026-04-11",
  techStack: ["FastAPI", "PostgreSQL", "Redis", "JWT", "Docker"],
  layers: [
    "Entry Point",
    "API Layer",
    "Business Logic",
    "Data Layer",
    "Utility",
    "External Integration",
  ],
};

export const graphNodes = [
  { id: "app.py", type: "Entry Point" },
  { id: "routes/auth.py", type: "API Layer" },
  { id: "routes/orders.py", type: "API Layer" },
  { id: "services/auth_service.py", type: "Business Logic" },
  { id: "services/order_service.py", type: "Business Logic" },
  { id: "models/user.py", type: "Data Layer" },
  { id: "utils/security.py", type: "Utility" },
  { id: "integrations/payment_gateway.py", type: "External Integration" },
];

export const graphEdges = [
  ["app.py", "routes/auth.py"],
  ["app.py", "routes/orders.py"],
  ["routes/auth.py", "services/auth_service.py"],
  ["routes/orders.py", "services/order_service.py"],
  ["services/auth_service.py", "models/user.py"],
  ["services/auth_service.py", "utils/security.py"],
  ["services/order_service.py", "integrations/payment_gateway.py"],
];

export const highImpactFiles = [
  {
    file: "routes/auth.py",
    role: "Authentication API",
    impact: 95,
    severity: "Critical",
    explanation: "All login/signup flows begin here, so endpoint bugs block all users.",
  },
  {
    file: "services/auth_service.py",
    role: "Core Auth Logic",
    impact: 92,
    severity: "Critical",
    explanation:
      "Owns token generation, password checks, and permission validation.",
  },
  {
    file: "models/user.py",
    role: "User Data Model",
    impact: 88,
    severity: "High",
    explanation: "Schema changes here affect auth, profile, and order ownership flows.",
  },
  {
    file: "utils/security.py",
    role: "Security Utilities",
    impact: 85,
    severity: "High",
    explanation:
      "Centralized hashing and encryption helpers used across the codebase.",
  },
];

export const onboardingPath = [
  {
    file: "app.py",
    role: "Entry Point",
    reason:
      "Start here to understand initialization, middleware, and route mounting.",
  },
  {
    file: "routes/auth.py",
    role: "API Layer",
    reason: "Learn how HTTP requests are validated and handed to services.",
  },
  {
    file: "services/auth_service.py",
    role: "Business Logic",
    reason: "This file contains the core identity and authorization decisions.",
  },
  {
    file: "models/user.py",
    role: "Data Layer",
    reason: "See user schema fields and how persistence maps to the domain model.",
  },
  {
    file: "utils/security.py",
    role: "Utility",
    reason: "Finish with reusable primitives that support secure operations.",
  },
];

export const filesWithSummaries = [
  {
    file: "app.py",
    role: "Entry Point",
    summary: {
      does: "Bootstraps FastAPI app, middleware, error handlers, and route modules.",
      matters: "It defines the app lifecycle and controls global behavior.",
      breakRisk:
        "Incorrect middleware ordering can break auth, CORS, and request tracing.",
      noticeFirst: "Inspect startup hooks and route registration order.",
    },
  },
  {
    file: "routes/auth.py",
    role: "API Layer",
    summary: {
      does: "Exposes login, signup, and token refresh endpoints.",
      matters: "It's the public contract for identity operations.",
      breakRisk: "Validation or response shape changes can break frontend auth flow.",
      noticeFirst: "Compare request schemas with service method signatures.",
    },
  },
  {
    file: "services/auth_service.py",
    role: "Business Logic",
    summary: {
      does: "Validates credentials, issues JWTs, and enforces role checks.",
      matters: "Contains business rules for who can access what.",
      breakRisk:
        "Token creation logic errors can compromise session security or lock users out.",
      noticeFirst: "Track token expiry and refresh token rotation rules.",
    },
  },
  {
    file: "models/user.py",
    role: "Data Layer",
    summary: {
      does: "Defines user ORM model and relationships to roles and orders.",
      matters: "Acts as the single source of truth for user attributes.",
      breakRisk: "Schema drift can trigger migration failures and API runtime errors.",
      noticeFirst: "Check indexed fields and required constraints.",
    },
  },
  {
    file: "routes/orders.py",
    role: "API Layer",
    summary: {
      does: "Handles order creation, retrieval, and status updates.",
      matters: "Represents a core product workflow tied to revenue.",
      breakRisk:
        "Permission or status transition bugs can expose private order data.",
      noticeFirst: "Review ownership checks before reading business logic.",
    },
  },
  {
    file: "services/order_service.py",
    role: "Business Logic",
    summary: {
      does: "Coordinates stock checks, payment initiation, and order persistence.",
      matters: "Contains transactional logic linking multiple subsystems.",
      breakRisk: "Partial failure handling mistakes can create inconsistent orders.",
      noticeFirst: "Understand rollback behavior around payment failure.",
    },
  },
  {
    file: "integrations/payment_gateway.py",
    role: "External Integration",
    summary: {
      does: "Wraps external payment API calls and normalizes responses.",
      matters: "Protects the app from vendor-specific API changes.",
      breakRisk: "Timeout or signature validation issues can block checkout.",
      noticeFirst: "Inspect retries, idempotency keys, and exception mapping.",
    },
  },
  {
    file: "utils/security.py",
    role: "Utility",
    summary: {
      does: "Provides hashing, salting, and token utility helpers.",
      matters: "Shared security foundations are reused by many modules.",
      breakRisk:
        "Weak hashing or accidental algorithm changes can create security gaps.",
      noticeFirst: "Verify cryptographic defaults and helper call sites.",
    },
  },
];

export const sampleQuestions = [
  {
    question: "Where is authentication handled?",
    answer:
      "Authentication starts at `routes/auth.py` and is implemented in `services/auth_service.py`, which performs credential checks and JWT issuance.",
  },
  {
    question: "How are orders connected to payments?",
    answer:
      "`services/order_service.py` calls `integrations/payment_gateway.py` to authorize and verify payment before persisting order status.",
  },
  {
    question: "What should I read first as a new developer?",
    answer:
      "Follow the onboarding path: `app.py` -> `routes/auth.py` -> `services/auth_service.py` -> `models/user.py` -> `utils/security.py`.",
  },
];
