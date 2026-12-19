
package com.gabriel.estacionamento_api.service;

import com.gabriel.estacionamento_api.entity.Cliente;
import com.gabriel.estacionamento_api.repository.ClienteRepository;
import com.gabriel.estacionamento_api.repository.VeiculoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ClienteService {

    private final ClienteRepository repository;
    private final VeiculoRepository veiculoRepository;

    public ClienteService(
            ClienteRepository repository,
            VeiculoRepository veiculoRepository) {
        this.repository = repository;
        this.veiculoRepository = veiculoRepository;
    }

    public List<Cliente> listarClientes() {
        return repository.findAll();
    }

    public Cliente salvarCliente(Cliente cliente) {
        return repository.save(cliente);
    }

    public Cliente buscarPorId(int id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Cliente não encontrado"));
    }

    public Cliente atualizarCliente(int id, Cliente clienteAtualizado) {

        Cliente cliente = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Cliente não encontrado"));

        cliente.setNome(clienteAtualizado.getNome());
        cliente.setCpf(clienteAtualizado.getCpf());

        return repository.save(cliente);
    }

    public void deletarCliente(int id) {

        buscarPorId(id);

        // O banco não deixa apagar um cliente que ainda tem veículos ligados a ele
        if (veiculoRepository.existsByClienteId(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Este cliente tem veículos cadastrados. Exclua os veículos dele antes de excluir o cliente.");
        }

        repository.deleteById(id);
    }
}
