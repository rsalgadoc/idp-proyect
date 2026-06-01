package com.idp.proyect2.config;

/**
 * Exception thrown when an OCI operation is requested but the OCI SDK
 * has not been configured (no ~/.oci/config or credentials available).
 */
public class OciNotConfiguredException extends RuntimeException {

    public OciNotConfiguredException(final String message) {
        super(message);
    }

    public OciNotConfiguredException(final String message, final Throwable cause) {
        super(message, cause);
    }
}
