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
    String detail = ex.getMostSpecificCause().getMessage(); // Mensaje técnico real
    String userMessage = "Error de base de datos";
    String technicalCode = "SQL_ERROR";

    if (detail.toLowerCase().contains("duplicate entry")) {
        userMessage = "Este registro ya existe";
        technicalCode = "DUPLICATE_ENTRY";
    } else if (detail.toLowerCase().contains("foreign key")) {
        userMessage = "No se puede realizar la acción: registro relacionado";
        technicalCode = "FOREIGN_KEY_VIOLATION";
    }

    return ResponseEntity.status(HttpStatus.CONFLICT)
                         .body(new ErrorResponse(userMessage, technicalCode + ": " + detail));
}


    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericError(Exception ex) {
        ex.printStackTrace(); 
        
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                             .body(new ErrorResponse("Error interno del servidor.", "INTERNAL_ERROR"));
    }

}
