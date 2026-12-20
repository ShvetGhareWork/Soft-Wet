---
title: Spring MVC and Builder
summary: Spring persistence and MVC layers (Entities, Repository, Services, Controller/DTOs) alongside Lombok @Builder.
section: Java and Spring
order: 7
sketch: /pages/page-11.png
---

## Key points

- Core Spring persistence and MVC stack: **ORM Hibernate**, **Spring JPA (DDL)**, **Lombok**, **JDBC** (method-level and class-level), **validation annotations**, **Repository**, **Services (MVC) & Dependency Injection**, and **DTOs**.
- **DTOs (Data Transfer Objects)** transfer only the required amount of information across controller boundaries.
- Lombok's `@Builder` generates the builder pattern to improve readability for complex objects.

## Details

### MVC Data Flow

1. **Entities / Models**: Information base for products, clients, and orders.
2. **Repository**: Interface for DB communication; executes database changes from services.
3. **Services**: Contains business logic for CRUD operations and returns results to the controller.
4. **Controller**: Exposes CRUD operations and exchanges **DTOs** to transfer only the required information (reducing, increasing, or manipulating data before forwarding, e.g., order confirmation).

### Lombok `@Builder` Annotation

```java
@Getter
@Builder
public class User {
    private String name;
    private int age;
}

User user = User.builder()
    .name("Shvet")
    .age(25)
    .build();
```
