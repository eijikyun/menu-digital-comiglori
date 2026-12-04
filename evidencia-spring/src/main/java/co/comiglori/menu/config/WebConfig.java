package co.comiglori.menu.config;

import co.comiglori.menu.servicio.FotoService;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/** Publica la carpeta de fotos subidas bajo la dirección /fotos. */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final FotoService fotos;

    public WebConfig(FotoService fotos) {
        this.fotos = fotos;
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registro) {
        registro.addResourceHandler("/fotos/**").addResourceLocations(fotos.getCarpeta().toUri().toString());
    }
}
