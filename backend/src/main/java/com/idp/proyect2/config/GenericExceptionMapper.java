package com.idp.proyect2.config;

import com.idp.proyect2.dto.ErrorResponse;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Catch-all exception mapper for unhandled runtime exceptions.
 * Returns 503 for OciNotConfiguredException, 500 for everything else.
 */
@Provider
public class GenericExceptionMapper implements ExceptionMapper<Exception> {

    private static final Logger LOG = LoggerFactory.getLogger(GenericExceptionMapper.class);

    @Override
    public Response toResponse(final Exception exception) {
        int status;
        String code;

        if (exception instanceof OciNotConfiguredException) {
            LOG.warn("OCI not configured: {}", exception.getMessage());
            status = 503;
            code = "SERVICE_UNAVAILABLE";
        } else {
            LOG.error("Unhandled exception: {}", exception.getMessage(), exception);
            status = 500;
            code = "INTERNAL_ERROR";
        }

        return Response.status(status)
                .entity(new ErrorResponse(
                        code,
                        exception.getMessage(),
                        status
                ))
                .build();
    }
}
