
package com.estacionamento.controller;

import com.estacionamento.model.Carro;
import com.estacionamento.service.CarroService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController //indica que essa classe recebe as requisições HTTP e devolve respostas (JSON)
@RequestMapping("/api/carros") // Define o endereço-base de todas as rotas dessa classe
public class CarroController {

    private final CarroService carroService;

    // Construtor: recebe o Service automaticamente
    public CarroController(CarroService carroService) {
        this.carroService = carroService;
    }

    // GET - Listar todos os carros
    @GetMapping
    public List<Carro> listarTodos() {
        return carroService.listarTodos();
    }

    // GET - Buscar carro pela placa
    @GetMapping("/{placa}")
    public Carro buscarPorPlaca(@PathVariable String placa) {
        return carroService.buscarPorPlaca(placa);
    }

    // POST - Cadastrar carro
    @PostMapping
    public Carro cadastrar(@RequestBody Carro carro) {      //@RequestBody recebe os dados enviados e retorna em JSON
        return carroService.cadastrar(carro);
    }

    // PUT - Atualizar carro
    @PutMapping("/{placa}")
    public Carro atualizar(
            @PathVariable String placa,
            @RequestBody Carro carro) {
        return carroService.atualizar(placa, carro);
    }

    // DELETE - Excluir carro
    @DeleteMapping("/{placa}")
    public void excluir(@PathVariable String placa) {
        carroService.excluir(placa);
    }
}
