-- Criação do banco de dados
CREATE DATABASE IF NOT EXISTS estacionamento;

-- Seleciona o banco
USE estacionamento;

-- Criação da tabela de carros
CREATE TABLE IF NOT EXISTS carro (
    placa CHAR(7) NOT NULL PRIMARY KEY,
    cor VARCHAR(20),
    descricao VARCHAR(100)
);

-- Dados iniciais para testes
INSERT INTO carro (placa, cor, descricao)
VALUES
    ('DST1234', 'Blue', 'ee'),
    ('TST1234', 'Azul', 'Carro de teste teste')
AS dados_novos
ON DUPLICATE KEY UPDATE
    cor = dados_novos.cor,
    descricao = dados_novos.descricao;