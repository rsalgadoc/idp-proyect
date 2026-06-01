package com.idp.proyect2.config;

import com.idp.proyect2.dto.ErrorResponse;
import com.oracle.bmc.model.BmcException;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Global exception mapper for Oracle OCI SDK errors.
 * Converts BmcException into clean JSON error responses with appropriate HTTP status codes.
 */
@Provider
public class OciExceptionMapper implements ExceptionMapper<BmcException> {

    private static final Logger LOG = LoggerFactory.getLogger(OciExceptionMapper.class);

    @Override
    public Response toResponse(final BmcException exception) {
        LOG.error("OCI SDK error: status={}, serviceCode={}, message={}",
                exception.getStatusCode(), exception.getServiceCode(), exception.getMessage());

        int httpStatus = exception.getStatusCode() >= 100 ? exception.getStatusCode() : 500;
        String serviceCode = exception.getServiceCode() != null
                ? exception.getServiceCode()
                : "UNKNOWN";

        return Response.status(httpStatus)
                .entity(new ErrorResponse(
                        serviceCode,
                        exception.getMessage(),
                        httpStatus
                ))
                .build();
    }
}
