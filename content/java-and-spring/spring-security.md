---
title: Spring Security
summary: Servlet filter chain, FilterChainProxy, AuthenticationManager, ProviderManager, UserDetailsService, and BCryptPasswordEncoder.
section: Java and Spring
order: 8
sketch: /pages/page-12.png
---

## Key points

- Every incoming HTTP request is intercepted by the **Servlet Filter Chain** and **`FilterChainProxy`** before reaching **`DispatcherServlet`**.
- **`AuthenticationManager`** (`ProviderManager`) loops through **`AuthenticationProvider`** implementations (`DaoAuthenticationProvider`, `InMemoryAuthenticationProvider`, `OAuth2AuthenticationProvider`).
- **`DaoAuthenticationProvider`** loads user records via **`UserDetailsService`** and verifies encoded passwords with **`BCryptPasswordEncoder`**.
- Authenticated principals are stored in **`SecurityContextHolder`** (`SecurityContext`).

## Details

### Spring Security Request Lifecycle

1. **Tomcat Server** receives **Incoming Request (1)** → passes through the **Servlet Filter Chain** (`CharacterEncoding`, `HiddenHttpMethod`, `RequestContext`, `ResourceUrlHeader`, `CorsFilter`).
2. **(2) `FilterChainProxy`** delegates to the **Security Filter Chain** (`WebAsyncManagerIntegration`, `SecurityContextPersistence`, `HeaderWriter`, `LogoutFilter`, `UsernamePasswordAuthenticationFilter`, plus custom filters). `return httpSecurity.build();` assembles all built-in and custom filters.
3. **(3) Get Auth User**: Delegates to **`AuthenticationManager`** (implemented by **`ProviderManager`**, which holds a list of providers and loops through them to find the matching one).
4. **(4–5) `AuthenticationProvider`s**:
   - `DaoAuthenticationProvider` fetches user details via **`UserDetailsService`** (`InMemoryUserDetailsManager` or `MyUserDetailsServiceImp` via `loadByUsername()`) and verifies passwords via **`PasswordEncoder`** (**`BCryptPasswordEncoder`** — passwords must always be stored encoded).
   - `User Entity` implements **`UserDetails`** (`getUsername`, `getPass`, `getAuthorities`).
5. **(6) Set Auth User in Context**: Stores the authenticated user in **`SecurityContextHolder`** (`SecurityContext`).
6. **(7) Dispatch**: Forwards to **`DispatcherServlet` & Controllers**.

### Authorization / Request Handling

`httpSecurity.requestMatchers(...)` configures route rules (e.g. `/profile`, `/admin`):

- `.permitAll()`: Allowed without authentication (e.g., landing page, `/api/auth/**`).
- `.authenticated()`: Authentication required (e.g., `/dashboard`).
- `.hasRole()`: Checks user roles; allows if matched, denies otherwise.

## Interview trap

`GlobalExceptionHandler` (`@RestControllerAdvice`) only catches exceptions inside Spring MVC (`DispatcherServlet`). Errors inside Spring Security filters (like an expired JWT) happen before `DispatcherServlet` and must be forwarded via `HandlerExceptionResolver`.
