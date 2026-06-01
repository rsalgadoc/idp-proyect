package com.idp.proyect2;

import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

/**
 * Base REST resource for the IDP Proyect2 backend.
 * This is a placeholder endpoint to verify the Quarkus setup.
 */
@Path("/hello")
public class GreetingResource {

    @GET
    @Produces(MediaType.TEXT_PLAIN)
    public String hello() {
        return "Hello from IDP Proyect2 backend on Quarkus!";
    }
}
