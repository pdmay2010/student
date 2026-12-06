# Student CRUD: Angular + Spring Boot + Oracle

This teaching project demonstrates two separate service layers:

1. The Angular component binds the form inputs to its model with `[(ngModel)]`.
2. The component calls the injectable Angular `StudentService`.
3. That service sends HTTP requests to Spring's `/api/students` REST API.
4. `StudentController` validates the request and delegates to the Spring `StudentService`.
5. The Spring service applies business rules and calls `StudentRepository`.
6. Spring Data JPA persists the entity in Oracle.

## Run locally

Use Java 17+, Maven, Node.js 20.19+ (Node.js 22 is recommended), and an Oracle database.

### Terminal 1: start the Spring Boot API

From the project root, configure the Oracle credentials and start Spring:

```powershell
$env:ORACLE_JDBC_URL = "jdbc:oracle:thin:@localhost:1521/XEPDB1"
$env:ORACLE_USERNAME = "your_oracle_username"
$env:ORACLE_PASSWORD = "your_oracle_password"
mvn spring-boot:run
```

Use the JDBC service name, username, and password that work for your Oracle installation. Keep these environment variables set in the same terminal that runs Maven.

### Terminal 2: start Angular

```powershell
cd frontend
npm.cmd install
npm.cmd start
```

Open `http://localhost:4200`. The Angular development proxy forwards `/api` requests to Spring Boot at `http://localhost:8080`.

## Build Angular to serve through Spring

From the project root:

```powershell
cd frontend
npm.cmd install
npm.cmd run build
cd ..
mvn spring-boot:run
```

The Angular production build is written to Spring's `src/main/resources/static` folder. Spring then serves the UI at `http://localhost:8080` and the API at `http://localhost:8080/api/students`.

## API endpoints

| Operation | Method and path |
| --- | --- |
| List students | `GET /api/students` |
| Get a student | `GET /api/students/{id}` |
| Create a student | `POST /api/students` |
| Update a student | `PUT /api/students/{id}` |
| Delete a student | `DELETE /api/students/{id}` |

## Where to learn the layers

- Angular binding and event handling: `frontend/src/app/app.html`
- Angular component state and UI actions: `frontend/src/app/app.ts`
- Angular HTTP service: `frontend/src/app/student.service.ts`
- Spring REST endpoints: `src/main/java/com/example/studentcrud/student/StudentController.java`
- Spring business/persistence flow: `StudentService.java` and `StudentRepository.java`
