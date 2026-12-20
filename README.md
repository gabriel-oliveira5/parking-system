# 🅿️ ParkControl: Parking Management System

🇧🇷 [Leia em português](README.pt-BR.md)

A system to manage a parking lot: register customers and vehicles, record check-ins and check-outs, and calculate the fee based on how long each vehicle stayed.

The project has a **React** web interface that talks to a **Java REST API (Spring Boot)** backed by a **MySQL** database. It also includes the original command-line version written in plain Java, where the project started.

> A study project built to practice Java, object-oriented programming, databases, and front-end/back-end integration.

## Features

- Create, edit, search, and delete customers
- Register vehicles linked to a customer
- Record vehicle check-in and check-out
- Fee calculated by the minute, with an optional flat-rate package
- Dashboard with revenue and occupancy
- Parking map (50 spots) showing free and occupied spots
- CPF (Brazilian ID) and license plate validation
- Monthly report (command-line version)

## Tech stack

| Part | Technologies |
| --- | --- |
| Front-end | React, Vite, JavaScript, CSS |
| Back-end | Java 17, Spring Boot, Spring Data JPA, REST API |
| Database | MySQL |
| Command-line version | Plain Java, Scanner, ArrayList |

## Screenshots

### Dashboard
![Dashboard with totals for customers, vehicles, spots, and revenue](docs/dashboard.png)

### Parking spots
![Map of the 50 spots, free in green and occupied in red](docs/controle-de-vagas.png)

### Check-ins and check-outs
![Recording vehicle check-in and check-out](docs/movimentacoes.png)

### Customers
![Customer list with edit and delete actions](docs/clientes.png)

## Getting started

### Prerequisites

- Java 17 or newer
- Node.js 20 or newer
- MySQL 8 with a database named `estacionamento`

### 1. Back-end (API)

The database password is not stored in the code. It comes from environment variables (see `backend/.env.example`):

| Variable | Required | Default |
| --- | --- | --- |
| `DB_PASSWORD` | yes | |
| `DB_USER` | no | `root` |
| `DB_URL` | no | `jdbc:mysql://localhost:3306/estacionamento` |

In IntelliJ, set them under **Run > Edit Configurations > Environment variables**. From a terminal (PowerShell):

```powershell
cd backend
$env:DB_PASSWORD="your-password"
./mvnw spring-boot:run
```

The API runs at `http://localhost:8080`.

### 2. Front-end

```bash
cd frontend
npm install
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173`).

### Command-line version

```bash
cd console/src
javac *.java
java Main
```

## Project structure

```text
backend/    Java API (Spring Boot + MySQL)
frontend/   React web interface
console/    command-line version in plain Java
docs/       README images
```

## Roadmap

- [ ] Automated tests (JUnit)
- [ ] Staff login
- [ ] Deploy the front-end and API online

## Author

**Gabriel Oliveira** · [GitHub](https://github.com/gabriel-oliveira5)
