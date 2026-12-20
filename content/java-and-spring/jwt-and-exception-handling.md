---
title: JWT and Exception Handling
summary: Stateless JWT [header, payload, signature] validation via JwtAuthFilter and GlobalExceptionHandler with HandlerExceptionResolver.
section: Java and Spring
order: 9
sketch: /pages/page-13.png
---

## Key points

- A **JWT** has three parts: **`[header, payload, signature]`**, sent on subsequent requests as `Authorization: Bearer <Token>`.
- **`JwtAuthFilter`** extracts `userId` / username from the token, populates **`SecurityContextHolder`**, and calls `chain.doFilter`.
- **`@RestControllerAdvice`** + **`@ExceptionHandler`** returns structured `APIError` responses (`msg`, `statusCode`, `time`).
- Filter-level exceptions (such as expired JWTs) require delegating to **`HandlerExceptionResolver`**.

## Details

### Sign Up, Login, and `JwtAuthFilter` Flow

- **Sign Up & Login**: `Sign Up` stores hashed credentials in the DB; `Login` (`/login` controller) authenticates via `AuthenticationManager` and `UserDetailsService`, then generates and returns a **JWT**.
- **Secured Request Flow (`JwtAuthFilter`)**:
  1. `HTTP Request` enters **Security Filters** → routed to the internal Spring Security chain.
  2. `JwtAuthFilter` fetches the `Authorization` token from the header, **extracts `userId` / username** by parsing it, and **matches details**.
  3. Adds the user to **`SecurityContextHolder`** (loads session data; released once logged out).
  4. Calls `chain.doFilter` to move to the next filters (`UsernamePasswordAuthenticationFilter` checks auth in `SecurityContextHolder`).
  5. Reaches `DispatcherServlet` & controllers, which read the user from `SecurityContextHolder`.

### Exception Handling

`GlobalExceptionHandling.java` is annotated with `@RestControllerAdvice` and `@ExceptionHandler("Exception")`, returning a custom `APIError` object (`msg`, `statusCode`, `time`, etc.).

- **Filter-Level Errors**: `GlobalExceptionHandler` works inside Spring MVC ("Spring Embassy"), so multi-level errors occurring outside it — such as **JWT expiry inside security filters** — cannot be handled by `@RestControllerAdvice` alone. They require a `try-catch` block delegating to **`HandlerExceptionResolver`**.
- **OAuth2**: Supported via `OAuth2AuthenticationProvider` in the `ProviderManager` chain.
