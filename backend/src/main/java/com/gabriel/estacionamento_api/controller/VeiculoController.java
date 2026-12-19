
package com.gabriel.estacionamento_api.controller;

import org.springframework.http.HttpStatus;
import com.gabriel.estacionamento_api.entity.Veiculo;
import com.gabriel.estacionamento_api.service.VeiculoService;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/veiculos")
public class VeiculoController {

    private final VeiculoService service;

    public VeiculoController(VeiculoService service) {
        this.service = service;
    }

    @PostMapping
    public Veiculo cadastrar(@Valid @RequestBody Veiculo veiculo) {
        return service.cadastrarVeiculo(veiculo);
    }

    @GetMapping
    public List<Veiculo> listar() {
        return service.listarVeiculos();
    }

    @GetMapping("/{id}")
    public Veiculo buscarPorId(@PathVariable("id") Integer id) {
        return service.buscarPorId(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletar(@PathVariable("id") Integer id) {
        service.deletarVeiculo(id);
    }

    @PutMapping("/{id}")
    public Veiculo atualizar(
            @PathVariable("id") Integer id,
            @Valid @RequestBody Veiculo veiculo) {
        return service.atualizarVeiculo(id, veiculo);
    }
}
