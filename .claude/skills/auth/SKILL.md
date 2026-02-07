# Skill: JWT Authentication

## Purpose
Handle stateless authentication using JWT tokens.

## Capabilities
- Define JWT payload (user_id, email, exp)
- Verify token signature using shared secret
- Decode token claims
- Enforce token expiration

## Security Rules
- Reject missing or invalid tokens
- Reject requests where URL user_id does not match token user_id

## Used By
- Auth Agent
- Backend Agent
- QA Agent
