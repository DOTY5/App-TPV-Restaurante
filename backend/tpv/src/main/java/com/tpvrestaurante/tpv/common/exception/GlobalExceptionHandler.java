package com.tpvrestaurante.tpv.common.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ErrorResponse> handleSqlError(DataIntegrityViolationException ex) {
        String detail = ex.getMostSpecificCause().getMessage().toLowerCase();
        String userMessage = "Error de base de datos";
        String technicalCode = "SQL_ERROR";

        if (detail.contains("duplicate entry")) {
            userMessage = "Este registro ya existe";
            technicalCode = "DUPLICATE_ENTRY";
        } else if (detail.contains("foreign key")) {
            userMessage = "No se puede realizar la acción: registro relacionado o inexistente";
            technicalCode = "FOREIGN_KEY_VIOLATION";
        }

        return ResponseEntity.status(HttpStatus.CONFLICT)
                             .body(new ErrorResponse(userMessage, technicalCode + ": " + ex.getMostSpecificCause().getMessage()));
    }

    @ExceptionHandler(jakarta.persistence.EntityNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(Exception ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                             .body(new ErrorResponse("El registro solicitado no existe.", "NOT_FOUND"));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericError(Exception ex) {
        ex.printStackTrace(); 
        
        if (ex.getCause() instanceof DataIntegrityViolationException) {
            return handleSqlError((DataIntegrityViolationException) ex.getCause());
        }

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                             .body(new ErrorResponse("Error interno del servidor: " + ex.getMessage(), "INTERNAL_ERROR"));
    }
}
