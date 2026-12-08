package co.comiglori.menu.servicio;

import static org.assertj.core.api.Assertions.assertThat;

import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import javax.imageio.ImageIO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.mock.web.MockMultipartFile;

/** Pruebas de la revisión, el guardado y el borrado de fotos, en una carpeta temporal. */
class FotoServiceTest {

    @TempDir
    Path carpeta;

    private FotoService fotos;

    @BeforeEach
    void crearServicio() throws IOException {
        fotos = new FotoService(carpeta.toString());
    }

    /** Imagen pequeña en el formato pedido: png, jpg o gif. */
    private byte[] imagen(String formato) throws IOException {
        ByteArrayOutputStream salida = new ByteArrayOutputStream();
        ImageIO.write(new BufferedImage(40, 30, BufferedImage.TYPE_INT_RGB), formato, salida);
        return salida.toByteArray();
    }

    private MockMultipartFile archivo(String nombre, byte[] datos) {
        return new MockMultipartFile("foto", nombre, "application/octet-stream", datos);
    }

    @Test
    void aceptaPngYJpgReales() throws IOException {
        assertThat(fotos.revisar(archivo("a.png", imagen("png")))).isNull();
        assertThat(fotos.revisar(archivo("a.jpg", imagen("jpg")))).isNull();
    }

    @Test
    void rechazaArchivosQueNoSonImagenAunqueDiganJpg() throws IOException {
        assertThat(fotos.revisar(archivo("a.jpg", "esto no es una imagen".getBytes())))
                .isEqualTo("La foto debe ser una imagen JPG o PNG válida");
        assertThat(fotos.revisar(archivo("a.png", imagen("gif"))))
                .isEqualTo("La foto debe ser una imagen JPG o PNG válida");
    }

    @Test
    void rechazaFotosDeMasDe2Mb() throws IOException {
        byte[] pesada = new byte[2 * 1024 * 1024 + 1];
        assertThat(fotos.revisar(archivo("a.jpg", pesada))).isEqualTo("La foto no puede pesar más de 2 MB");
    }

    @Test
    void guardaConNombreNuevoYBorraSoloFotosSubidas() throws IOException {
        String ruta = fotos.guardar(archivo("../../mala.jpg", imagen("png")));
        assertThat(ruta).matches("\\./fotos/[0-9a-f-]{36}\\.png");
        Path guardada = carpeta.resolve(ruta.substring("./fotos/".length()));
        assertThat(guardada).exists();

        fotos.borrar("./assets/productos/empanada.jpg");
        fotos.borrar("../" + guardada.getFileName());
        assertThat(guardada).exists();

        fotos.borrar(ruta);
        assertThat(Files.exists(guardada)).isFalse();
    }
}
