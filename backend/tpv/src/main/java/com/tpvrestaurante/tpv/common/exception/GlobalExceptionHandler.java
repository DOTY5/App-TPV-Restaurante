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
    String userMessage = "Error de base de datos"; // Por defecto

    if (detail.contains("duplicate entry")) {
        userMessage = "Este registro ya existe";
    } 
    // Detección de Llave Foránea (Foreign Key)
    else if (detail.contains("foreign key") || detail.contains("constraint fails")) {
        userMessage = "No se puede eliminar: este registro está siendo usado en otra parte";
    }

    return ResponseEntity.status(HttpStatus.CONFLICT)
                         .body(new ErrorResponse(userMessage, "SQL_ERROR"));
}


    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericError(Exception ex) {
        ex.printStackTrace(); 
        
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                             .body(new ErrorResponse("Error interno del servidor.", "INTERNAL_ERROR"));
    }

}
