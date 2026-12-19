package com.gabriel.estacionamento_api.repository;

import com.gabriel.estacionamento_api.entity.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClienteRepository extends JpaRepository<Cliente, Integer> {


}