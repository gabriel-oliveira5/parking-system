
package com.gabriel.estacionamento_api.service;

import com.gabriel.estacionamento_api.entity.Cliente;
import com.gabriel.estacionamento_api.repository.ClienteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClienteService {

    private final ClienteRepository repository;

    public ClienteService(ClienteRepository repository) {
        this.repository = repository;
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
        repository.deleteById(id);
    }
}
