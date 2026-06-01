package com.idp.proyect2.dto;

/**
 * Standard error response returned by all REST endpoints.
 *
 * @param code    OCI SDK error code or "INTERNAL_ERROR"
 * @param message Human-readable error description
 * @param status  HTTP status code
 */
public record ErrorResponse(
        String code,
        String message,
        int status
) {
    public ErrorResponse {
        if (code == null || code.isBlank()) {
            code = "UNKNOWN_ERROR";
        }
        if (message == null) {
            message = "No error details provided";
        }
        if (status < 100) {
            status = 500;
        }
    }
}
