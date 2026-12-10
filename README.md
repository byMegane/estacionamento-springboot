# estacionamento-springboot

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