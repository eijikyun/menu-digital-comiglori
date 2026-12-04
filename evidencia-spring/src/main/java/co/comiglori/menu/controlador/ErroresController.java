package co.comiglori.menu.controlador;

import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

/** Errores comunes a todas las pantallas, sin mostrar detalles internos. */
@ControllerAdvice
public class ErroresController {

    private static final Logger REGISTRO = LoggerFactory.getLogger(ErroresController.class);

    /**
     * Envío que pasa el límite del servidor. Se responde sin JSP, porque una vista volvería a leer
     * el envío rechazado y fallaría.
     */
    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ResponseEntity<String> archivoMuyGrande(HttpServletRequest peticion) {
        String pagina = """
                <!DOCTYPE html>
                <html lang="es">
                <head><meta charset="utf-8"><title>Archivo muy grande</title></head>
                <body>
                    <h1>Archivo muy grande</h1>
                    <p>La foto no puede pesar más de 2 MB</p>
                    <a href="%s/productos">Volver a los productos</a>
                </body>
                </html>
                """.formatted(peticion.getContextPath());
        return ResponseEntity.status(HttpStatus.CONTENT_TOO_LARGE)
                .contentType(MediaType.parseMediaType("text/html;charset=UTF-8"))
                .body(pagina);
    }

    @ExceptionHandler(DataAccessException.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public String falloDeBaseDeDatos(DataAccessException error, Model modelo) {
        REGISTRO.error("Error de base de datos", error);
        modelo.addAttribute("tituloError", "Error");
        modelo.addAttribute("mensajeError", "Ocurrió un error en el servidor, intenta de nuevo");
        return "fallo";
    }
}
