
package com.gabriel.estacionamento_api.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // Erros com status definido no código (ex.: 409 ao excluir cliente com veículos)
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<String> tratarStatus(ResponseStatusException erro) {
        return ResponseEntity
                .status(erro.getStatusCode())
                .body(erro.getReason());
    }

    // O banco recusou a operação porque existem registros ligados a este
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<String> tratarIntegridade(DataIntegrityViolationException erro) {
        return ResponseEntity
                .status(HttpStatus.CONFLICT)
                .body("Não foi possível concluir: existem outros registros ligados a este item.");
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> tratarErro(RuntimeException erro) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(erro.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<String> tratarValidacao(
            MethodArgumentNotValidException erro) {

        String mensagem = erro.getBindingResult()
                .getFieldErrors()
                .get(0)
                .getDefaultMessage();

        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(mensagem);
    }
}
