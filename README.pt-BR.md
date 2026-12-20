# 🅿️ ParkControl: Sistema de Estacionamento

🇺🇸 [Read in English](README.md)

Sistema para gerenciar um estacionamento: cadastro de clientes e veículos, registro de entrada e saída e cálculo do valor por tempo de permanência.

O projeto tem uma interface web em **React** que conversa com uma **API REST em Java (Spring Boot)** ligada a um banco **MySQL**. Também tem a versão de terminal em Java puro, onde o projeto começou.

> Projeto de estudo, feito para praticar Java, orientação a objetos, banco de dados e integração entre front-end e back-end.

## Funcionalidades

- Cadastro, edição, pesquisa e exclusão de clientes
- Cadastro de veículos ligados a um cliente
- Registro de entrada e saída de veículos
- Cálculo do valor por minutos, com opção de pacote
- Dashboard com faturamento e ocupação
- Mapa de vagas (50 vagas) com as livres e as ocupadas
- Validação de CPF e de placa
- Relatório mensal (versão de terminal)

## Tecnologias

| Parte | Tecnologias |
| --- | --- |
| Front-end | React, Vite, JavaScript, CSS |
| Back-end | Java 17, Spring Boot, Spring Data JPA, API REST |
| Banco de dados | MySQL |
| Versão de terminal | Java puro, Scanner, ArrayList |

## Telas

### Dashboard
![Dashboard com totais de clientes, veículos, vagas e faturamento](docs/dashboard.png)

### Controle de vagas
![Mapa das 50 vagas, livres em verde e ocupadas em vermelho](docs/controle-de-vagas.png)

### Movimentações
![Registro de entrada e saída de veículos](docs/movimentacoes.png)

### Clientes
![Lista de clientes com opções de editar e excluir](docs/clientes.png)

## Como rodar

### Pré-requisitos

- Java 17 ou mais novo
- Node.js 20 ou mais novo
- MySQL 8 com um banco chamado `estacionamento`

### 1. Back-end (API)

A senha do banco não fica no código. Ela vem de variáveis de ambiente (veja `backend/.env.example`):

| Variável | Obrigatória | Padrão |
| --- | --- | --- |
| `DB_PASSWORD` | sim | |
| `DB_USER` | não | `root` |
| `DB_URL` | não | `jdbc:mysql://localhost:3306/estacionamento` |

No IntelliJ, configure em **Run > Edit Configurations > Environment variables**. Pelo terminal (PowerShell):

```powershell
cd backend
$env:DB_PASSWORD="sua-senha"
./mvnw spring-boot:run
```

A API sobe em `http://localhost:8080`.

### 2. Front-end

```bash
cd frontend
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

### Versão de terminal

```bash
cd console/src
javac *.java
java Main
```

## Estrutura

```text
backend/    API Java (Spring Boot + MySQL)
frontend/   interface web em React
console/    versão de terminal em Java puro
docs/       imagens do README
```

## Próximos passos

- [ ] Testes automatizados (JUnit)
- [ ] Login para os funcionários
- [ ] Deploy online do front e da API

## Autor

**Gabriel Oliveira** · [GitHub](https://github.com/gabriel-oliveira5)
