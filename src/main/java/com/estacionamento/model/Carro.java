package com.estacionamento.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity //diz pro spring que essa classe representa uma entidade no banco
@Table(name = "carro") //diz que a classe é da tabela "carro"
public class Carro {

    @Id // define placa como chave primaria
    // @Column - configura a ligação entre atributo Java e coluna MySQL
    // pegando a linha de baixo como exemplo, (name = "placa") está dizendo que o nome da coluna no MySQL se chama "placa", "length" diz o tamanho maximo, etc

    @Column(name = "placa", nullable = false, length = 7, columnDefinition = "CHAR(7)")
    private String placa;

    @Column(name = "cor", length = 20)
    private String cor;

    @Column(name = "descricao", length = 100)
    private String descricao;

    //Construtor 1 - nao tem atribuições por que o JPA precisa de um construtor vazio
    public Carro() {
    }

    //Construtor 2 - ele permite criar um carro ja dando parametros 
    public Carro(String placa, String cor, String descricao) {
        this.placa = placa;
        this.cor = cor;
        this.descricao = descricao;      // aqui, por exemplo, ele está falando: coloque na descrição desse carro (this.descrição) o valor recebido no input (= descricao)
    }

    //GET e SET pra cada atributo, permitindo atribuir e consultar valores
    public String getPlaca() {
        return placa;
    }

    public void setPlaca(String placa) {
        this.placa = placa;
    }

    public String getCor() {
        return cor;
    }

    public void setCor(String cor) {
        this.cor = cor;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }
}