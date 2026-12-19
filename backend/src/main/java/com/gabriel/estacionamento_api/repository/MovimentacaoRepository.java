
package com.gabriel.estacionamento_api.repository;

import com.gabriel.estacionamento_api.entity.Movimentacao;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MovimentacaoRepository extends JpaRepository<Movimentacao, Integer> {

    boolean existsByVeiculoIdAndDataSaidaIsNull(Integer veiculoId);

    long countByDataSaidaIsNull();

    boolean existsByVeiculoId(Integer veiculoId);

}
