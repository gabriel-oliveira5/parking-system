package com.gabriel.estacionamento_api.repository;

import com.gabriel.estacionamento_api.entity.Veiculo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VeiculoRepository extends JpaRepository<Veiculo, Integer> {

    boolean existsByPlacaIgnoreCase(String placa);

    boolean existsByPlacaIgnoreCaseAndIdNot(String placa, Integer id);

    boolean existsByClienteId(Integer clienteId);

}