
package com.gabriel.estacionamento_api.service;

import com.gabriel.estacionamento_api.entity.Cliente;
import com.gabriel.estacionamento_api.entity.Veiculo;
import com.gabriel.estacionamento_api.repository.ClienteRepository;
import com.gabriel.estacionamento_api.repository.MovimentacaoRepository;
import com.gabriel.estacionamento_api.repository.VeiculoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class VeiculoService {

    private final VeiculoRepository repository;
    private final ClienteRepository clienteRepository;
    private final MovimentacaoRepository movimentacaoRepository;

    public VeiculoService(
            VeiculoRepository repository,
            ClienteRepository clienteRepository,
            MovimentacaoRepository movimentacaoRepository) {
        this.repository = repository;
        this.clienteRepository = clienteRepository;
        this.movimentacaoRepository = movimentacaoRepository;
    }

    public Veiculo cadastrarVeiculo(Veiculo veiculo) {

        String placa = veiculo.getPlaca().trim().toUpperCase();

        if (repository.existsByPlacaIgnoreCase(placa)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Esta placa já está cadastrada."
            );
        }

        veiculo.setPlaca(placa);

        Integer idCliente = veiculo.getCliente().getId();

        Cliente cliente = clienteRepository.findById(idCliente)
                .orElseThrow(() ->
                        new RuntimeException("Cliente não encontrado"));

        veiculo.setCliente(cliente);

        return repository.save(veiculo);
    }

    public List<Veiculo> listarVeiculos() {
        return repository.findAll();
    }

    public Veiculo buscarPorId(Integer id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Veículo não encontrado"));
    }

    public void deletarVeiculo(Integer id) {

        buscarPorId(id);

        if (movimentacaoRepository.existsByVeiculoIdAndDataSaidaIsNull(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Este veículo está estacionado agora. Registre a saída antes de excluir.");
        }

        // Apagar o veículo apagaria o histórico de pagamentos (faturamento)
        if (movimentacaoRepository.existsByVeiculoId(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Este veículo tem histórico de movimentações e não pode ser excluído, para não perder o faturamento.");
        }

        repository.deleteById(id);
    }

    public Veiculo atualizarVeiculo(Integer id, Veiculo dadosAtualizados) {

        Veiculo veiculo = buscarPorId(id);

        String placa = dadosAtualizados.getPlaca().trim().toUpperCase();

        if (repository.existsByPlacaIgnoreCaseAndIdNot(placa, id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Esta placa já está cadastrada em outro veículo."
            );
        }

        veiculo.setPlaca(placa);
        veiculo.setModelo(dadosAtualizados.getModelo());

        Integer idCliente = dadosAtualizados.getCliente().getId();

        Cliente cliente = clienteRepository.findById(idCliente)
                .orElseThrow(() ->
                        new RuntimeException("Cliente não encontrado"));

        veiculo.setCliente(cliente);

        return repository.save(veiculo);
    }
}
