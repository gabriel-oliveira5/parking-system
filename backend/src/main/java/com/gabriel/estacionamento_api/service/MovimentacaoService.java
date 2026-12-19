
package com.gabriel.estacionamento_api.service;

import com.gabriel.estacionamento_api.entity.Movimentacao;
import com.gabriel.estacionamento_api.entity.Veiculo;
import com.gabriel.estacionamento_api.repository.MovimentacaoRepository;
import com.gabriel.estacionamento_api.repository.VeiculoRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

@Service
public class MovimentacaoService {

    private final MovimentacaoRepository movimentacaoRepository;
    private final VeiculoRepository veiculoRepository;

    public MovimentacaoService(
            MovimentacaoRepository movimentacaoRepository,
            VeiculoRepository veiculoRepository) {

        this.movimentacaoRepository = movimentacaoRepository;
        this.veiculoRepository = veiculoRepository;
    }

    public Movimentacao registrarEntrada(Integer veiculoId) {

        Veiculo veiculo = veiculoRepository.findById(veiculoId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Veículo não encontrado"));

        if (movimentacaoRepository.existsByVeiculoIdAndDataSaidaIsNull(veiculoId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Este veículo já está estacionado");
        }

        if (movimentacaoRepository.countByDataSaidaIsNull() >= 50) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Estacionamento lotado");
        }

        Movimentacao movimentacao = new Movimentacao();

        movimentacao.setVeiculo(veiculo);
        movimentacao.setDataEntrada(LocalDateTime.now());

        return movimentacaoRepository.save(movimentacao);
    }
}
