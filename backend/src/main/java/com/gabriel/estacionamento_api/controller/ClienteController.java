
package com.gabriel.estacionamento_api.controller;

import com.gabriel.estacionamento_api.entity.Cliente;
import com.gabriel.estacionamento_api.service.ClienteService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")


@RestController
public class ClienteController {

    private final ClienteService service;

    public ClienteController(ClienteService service) {
        this.service = service;
    }

    @GetMapping("/clientes")
    public List<Cliente> listarClientes() {
        return service.listarClientes();
    }

    @PostMapping("/clientes")
    public Cliente salvarCliente(@Valid @RequestBody Cliente cliente) {
        return service.salvarCliente(cliente);
    }

    @GetMapping("/clientes/{id}")
    public Cliente buscarPorId(@PathVariable("id") int id) {
        return service.buscarPorId(id);
    }

    @PutMapping("/clientes/{id}")
    public Cliente atualizarCliente(
            @PathVariable("id") int id,
            @Valid @RequestBody Cliente cliente
    ) {
        return service.atualizarCliente(id, cliente);
    }

    @DeleteMapping("/clientes/{id}")
    public void deletarCliente(@PathVariable("id") int id) {
        service.deletarCliente(id);
    }
}


