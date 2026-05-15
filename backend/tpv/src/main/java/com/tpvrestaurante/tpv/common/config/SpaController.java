package com.tpvrestaurante.tpv.common.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class SpaController {

    @RequestMapping(value = "/{path:[^\\.]*}")
    public String redirect(jakarta.servlet.http.HttpServletRequest request) {
        String uri = request.getRequestURI();
        
        if (uri.startsWith("/docs") || uri.startsWith("/json") || uri.startsWith("/db-h2")) {
            return "forward:" + uri;
        }
        
        return "forward:/index.html";
    }
}
