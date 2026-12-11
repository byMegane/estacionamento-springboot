# estacionamento-springboot

GRUPO COMPOSTO POR:

- [Rodrigo Mateus Alvarenga Silva](https://github.com/byMegane)
- [Lhorrany Cerqueira](https://github.com/lhorranycerqueira)
- [Rafael Ramos](https://github.com/R4faRamos2208)
- [Matheus Minami Pacheco](https://github.com/math-mp)
- [Nycollas Carneiro](https://github.com/Nycollas009)

# Estacionamento — Spring Boot

Sistema de gerenciamento de estacionamento desenvolvido em Java com Spring Boot e MySQL.

O projeto permite cadastrar, consultar, atualizar e excluir veículos por meio de uma API REST.

## Tecnologias utilizadas

- Java 25
- Spring Boot 4.2.0
- Maven
- Spring Web
- Spring Data JPA
- MySQL 8+
- MySQL Connector/J

## Estrutura do projeto

```text
estacionamento/
├── database/
│   └── estacionamento.sql
├── src/
│   └── main/
│       ├── java/com/estacionamento/
│       │   ├── controller/
│       │   ├── model/
│       │   ├── repository/
│       │   ├── service/
│       │   └── EstacionamentoApplication.java
│       └── resources/
│           └── application.properties
├── .env.example
├── pom.xml
└── README.md
```

## Pré-requisitos

Antes de executar o projeto, instale:

- Java JDK 25.
- MySQL Server 8 ou superior.
- MySQL Workbench (para executar o script SQL).
- Git.

## 1. Clonar o repositório

```bash
git clone https://github.com/byMegane/estacionamento-springboot.git
```

Entre na pasta:

```bash
cd estacionamento-springboot
```

## 2. Configurar o banco de dados

Cada integrante utilizará seu próprio MySQL local.

1. Abra o MySQL Workbench.
2. Conecte-se ao seu servidor MySQL.
3. Abra o arquivo `database/estacionamento.sql`.
4. Execute o script pelo botão de raio.
5. Confira se o banco `estacionamento` e a tabela `carro` foram criados.

O script também insere os registros iniciais de exemplo.

**Importante:** cada integrante terá seu próprio banco local. As alterações feitas em um computador não aparecem automaticamente nos bancos dos outros integrantes.

## 3. Configurar as credenciais

O projeto utiliza variáveis de ambiente para proteger as credenciais do banco de dados.

No PowerShell, configure:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/estacionamento"
$env:DB_USER="root"
$env:DB_PASSWORD="SUA_SENHA"
```

Substitua `SUA_SENHA` pela senha do seu próprio MySQL.

Caso seu MySQL não utilize senha, configure:

```powershell
$env:DB_PASSWORD=""
```

Essas configurações são locais e não devem ser publicadas no GitHub.

## 4. Executar o projeto

Na pasta principal do projeto, execute:

```powershell
.\mvnw.cmd spring-boot:run
```

Quando o servidor iniciar corretamente, estará disponível em:

`http://localhost:8080`

## 5. Endpoints da API

A API utiliza o endereço-base `/api/carros`.

| Método | Rota | Função |
|---|---|---|
| GET | `/api/carros` | Listar todos os carros |
| GET | `/api/carros/{placa}` | Buscar carro pela placa |
| POST | `/api/carros` | Cadastrar carro |
| PUT | `/api/carros/{placa}` | Atualizar carro |
| DELETE | `/api/carros/{placa}` | Excluir carro |

### Exemplo de cadastro (POST)

Rota:

`http://localhost:8080/api/carros`

Corpo da requisição (JSON):

```json
{
  "placa": "ABC1234",
  "cor": "Vermelho",
  "descricao": "Carro de exemplo"
}
```

### Exemplo de atualização (PUT)

Rota:

`http://localhost:8080/api/carros/ABC1234`

Corpo da requisição:

```json
{
  "cor": "Preto",
  "descricao": "Carro atualizado"
}
```

## Organização do backend

O projeto utiliza uma arquitetura dividida em camadas:

- **Model:** representa os dados e as entidades do sistema.
- **Repository:** realiza o acesso ao banco de dados.
- **Service:** concentra as regras e operações do sistema.
- **Controller:** recebe as requisições HTTP e retorna as respostas da API.

## Segurança

- Não publique senhas ou credenciais do MySQL.
- Não envie arquivos `.env` para o GitHub.
- Utilize suas próprias credenciais nas variáveis de ambiente.
- O arquivo `.env.example` serve apenas como modelo de configuração.







---------------------------------------------

## Anotações:

## Arquitetura do Backend

O backend utiliza a arquitetura em camadas para organizar as responsabilidades da aplicação.

### Model (Carro)
Representa os dados de um carro, definindo os atributos que serão utilizados pelo sistema.

### Repository (CarroRepository)
Responsável pelo acesso ao banco de dados, permitindo realizar consultas, inserções, atualizações e exclusões.

### Service (CarroService)
Organiza as operações e regras de negócio da aplicação, utilizando o Repository para manipular os dados.

---

## Service — CarroService

O Service utiliza anotações do Spring para gerenciar seus componentes e dependências.

| Anotação | Função |
|---|---|
| `@Service` | Informa ao Spring que a classe é um componente responsável pela lógica de negócio da aplicação. |
| `@Autowired` | Permite que o Spring injete automaticamente uma dependência necessária na classe. |

**Exemplo:** utilizamos o `CarroRepository` dentro do `CarroService` para acessar o banco de dados e executar as operações necessárias.

### Operações CRUD

No arquivo `CarroService`, implementamos os métodos responsáveis pelo CRUD:

| Método | Operação | Função |
|---|---|---|
| `listarTodos()` | READ | Lista todos os carros cadastrados. |
| `buscarPorPlaca()` | READ | Busca um carro pela placa. |
| `cadastrar()` | CREATE | Cadastra um novo carro. |
| `atualizar()` | UPDATE | Atualiza os dados de um carro. |
| `excluir()` | DELETE | Exclui um carro. |

---

## Controller — CarroController

O Controller é responsável por receber as requisições HTTP, chamar os métodos do Service e retornar as respostas ao cliente, normalmente em formato JSON.

### Anotações do Spring

| Anotação | Função |
|---|---|
| `@RestController` | Indica que a classe recebe requisições e retorna respostas, normalmente em JSON. |
| `@RequestMapping` | Define o endereço-base das rotas da API. |
| `@GetMapping` | Mapeia requisições HTTP GET. |
| `@PostMapping` | Mapeia requisições HTTP POST. |
| `@PutMapping` | Mapeia requisições HTTP PUT. |
| `@DeleteMapping` | Mapeia requisições HTTP DELETE. |
| `@PathVariable` | Recebe valores informados diretamente na URL. |
| `@RequestBody` | Recebe os dados enviados no corpo da requisição. |

### Métodos HTTP utilizados

| Método HTTP | Operação CRUD | Finalidade |
|---|---|---|
| `GET` | READ | Consultar registros. |
| `POST` | CREATE | Cadastrar registros. |
| `PUT` | UPDATE | Atualizar registros. |
| `DELETE` | DELETE | Excluir registros. |

### Resumo do funcionamento

1. O **Controller** recebe a requisição enviada pelo frontend.
2. O **Service** executa a lógica necessária.
3. O **Repository** acessa o banco de dados.
4. O resultado retorna ao Controller, que envia a resposta ao frontend.
