
package com.estacionamento.service;

import com.estacionamento.model.Carro;
import com.estacionamento.repository.CarroRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarroService {

    // Diz que CarroService precisa do carroRepository pra funcionar 
    private final CarroRepository carroRepository;

    // Construtor: recebe o Repository automaticamente pelo Spring
    public CarroService(CarroRepository carroRepository) {
        this.carroRepository = carroRepository;
    }

    // Listar todos os carros
    public List<Carro> listarTodos() {
        return carroRepository.findAll(); //findAll é um metodo do carroRepository que recebemos do JpaRepository
    }

    // Buscar um carro pela placa
    public Carro buscarPorPlaca(String placa) {
        return carroRepository.findById(placa)
                .orElseThrow(() -> new RuntimeException("Carro não encontrado"));
    }

    // Cadastrar um carro
    public Carro cadastrar(Carro carro) {
        if (carroRepository.existsById(carro.getPlaca())) {
            throw new RuntimeException("Já existe um carro com essa placa"); //pra que não tenha 2 carros com a mesma placa
        }

        return carroRepository.save(carro);
    }

    // Atualizar um carro
    public Carro atualizar(String placa, Carro carroAtualizado) {
        Carro carroExistente = buscarPorPlaca(placa);

        carroExistente.setCor(carroAtualizado.getCor());
        carroExistente.setDescricao(carroAtualizado.getDescricao());

        return carroRepository.save(carroExistente);
    }

    // Excluir um carro
    public void excluir(String placa) {
        Carro carro = buscarPorPlaca(placa);
        carroRepository.delete(carro);
    }
}
