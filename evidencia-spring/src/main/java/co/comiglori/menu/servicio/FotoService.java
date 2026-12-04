package co.comiglori.menu.servicio;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Iterator;
import java.util.UUID;
import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.stream.ImageInputStream;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/** Fotos que se suben desde el formulario de producto. */
@Service
public class FotoService {

    private static final Logger REGISTRO = LoggerFactory.getLogger(FotoService.class);
    private static final long PESO_MAXIMO = 2 * 1024 * 1024;
    private static final int LADO_MAXIMO = 6000;

    private final Path carpeta;

    public FotoService(@Value("${app.carpeta-fotos}") String carpeta) throws IOException {
        this.carpeta = Path.of(carpeta).toAbsolutePath();
        Files.createDirectories(this.carpeta);
    }

    public Path getCarpeta() {
        return carpeta;
    }

    /**
     * Revisa el archivo subido. No se confía en el nombre: se lee el contenido para saber si es una imagen.
     *
     * @param foto archivo recibido
     * @return mensaje de error, o null si se puede guardar
     */
    public String revisar(MultipartFile foto) throws IOException {
        if (foto.getSize() > PESO_MAXIMO) {
            return "La foto no puede pesar más de 2 MB";
        }
        return extension(foto) == null ? "La foto debe ser una imagen JPG o PNG válida" : null;
    }

    /**
     * Guarda una foto ya revisada con un nombre nuevo, así no se usa el nombre que envía el navegador.
     *
     * @param foto archivo recibido
     * @return ruta que se guarda en la base de datos
     */
    public String guardar(MultipartFile foto) throws IOException {
        String nombre = UUID.randomUUID() + extension(foto);
        try (InputStream datos = foto.getInputStream()) {
            Files.copy(datos, carpeta.resolve(nombre));
        }
        return "./fotos/" + nombre;
    }

    /** Borra la foto subida de un producto eliminado. Las fotos que vienen con la aplicación no se tocan. */
    public void borrar(String ruta) {
        if (ruta == null || !ruta.matches("\\./fotos/[0-9a-f-]{36}\\.(jpg|png)")) {
            return;
        }
        try {
            Files.deleteIfExists(carpeta.resolve(ruta.substring("./fotos/".length())));
        } catch (IOException error) {
            // El producto ya se borró; un archivo que no se pudo quitar solo se anota
            REGISTRO.warn("No se pudo borrar la foto {}", ruta, error);
        }
    }

    /** Devuelve .jpg o .png según el contenido, o null si no es una imagen de esos formatos. */
    private String extension(MultipartFile foto) throws IOException {
        try (InputStream datos = foto.getInputStream();
                ImageInputStream imagen = ImageIO.createImageInputStream(datos)) {
            Iterator<ImageReader> lectores = ImageIO.getImageReaders(imagen);
            if (!lectores.hasNext()) {
                return null;
            }
            ImageReader lector = lectores.next();
            try {
                lector.setInput(imagen);
                String formato = lector.getFormatName().toLowerCase();
                // El tamaño se revisa antes de abrir la imagen, para no llenar la memoria
                if (lector.getWidth(0) > LADO_MAXIMO || lector.getHeight(0) > LADO_MAXIMO) {
                    return null;
                }
                lector.read(0);
                return switch (formato) {
                    case "jpeg" -> ".jpg";
                    case "png" -> ".png";
                    default -> null;
                };
            } catch (IOException | RuntimeException error) {
                // Archivo dañado o incompleto
                return null;
            } finally {
                lector.dispose();
            }
        }
    }
}
