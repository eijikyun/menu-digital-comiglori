package co.comiglori.menu;

import co.comiglori.menu.repositorio.CategoriaRepository;
import co.comiglori.menu.repositorio.ProductoRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

/** Punto de entrada: Spring Boot arranca Tomcat y crea los objetos de la aplicación. */
@SpringBootApplication
public class MenuApplication {

    private static final Logger REGISTRO = LoggerFactory.getLogger(MenuApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(MenuApplication.class, args);
    }

    /** Al arrancar cuenta los registros, así se ve en la consola que la conexión funciona. */
    @Bean
    CommandLineRunner comprobarConexion(ProductoRepository productos, CategoriaRepository categorias) {
        return args -> REGISTRO.info("Conexión correcta: {} productos en {} categorías",
                productos.count(), categorias.count());
    }
}
