
package com.estacionamento.repository;

import com.estacionamento.model.Carro;
import org.springframework.data.jpa.repository.JpaRepository;

// A interface define operações que podem ser utilizadas
// A parte "extends JpaRepository<Carro, String>" fala que o repositorio vai herdar as operações do JpaRepository, recebendo os parametros <Carro, String>, carro é o carro em si e a string é a chave primaria do carro, ou seja, a placa #tmj
public interface CarroRepository extends JpaRepository<Carro, String> {

}

// COM ISSO, JA PODEMOS: consultar dados, buscar dados especificos, adicionar, alterar e excluir um carro, verificar se uma placa existe.