# estacionamento-springboot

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

anotações:

- Model (Carro): representa os dados de um carro.
- Repository (CarroRepository): permite acessar o banco de dados.
- Service (CarroService): organiza o que o sistema deve fazer com esses dados.

## Service: 

@Service - Informa ao Spring que essa classe é um componente responsável pela lógica de negócio da aplicação.

@Autowired - Permite que o Spring forneça automaticamente uma instância de outra classe ou interface que precisamos utilizar.

No caso, queremos utilizar o CarroRepository dentro do CarroService

-----------------------------------------

no arquivo service, conseguimos construir o CRUD pelos metodos:

listarTodos()	  |  READ
buscarPorPlaca()  |  READ
cadastrar()	      |  CREATE
atualizar()	      |  UPDATE
excluir()	      |  DELETE

## CONTROLLER

(tabela)

Anotação	        Função
@RestController - Indica que a classe recebe requisições e retorna respostas, normalmente em JSON.
@RequestMapping	- Define o endereço-base das rotas.
@GetMapping	- Recebe requisições GET (consultas).
@PostMapping - Recebe requisições POST (cadastros).

(tabela)

@GetMapping	Consultar
@PostMapping	Cadastrar
@PutMapping	Atualizar
@DeleteMapping	Excluir
@PathVariable	Receber valor da URL
@RequestBody	Receber dados do corpo da requisição
