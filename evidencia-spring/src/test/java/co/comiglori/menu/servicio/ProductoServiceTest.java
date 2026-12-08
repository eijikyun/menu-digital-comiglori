package co.comiglori.menu.servicio;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import co.comiglori.menu.modelo.Producto;
import co.comiglori.menu.repositorio.CategoriaRepository;
import co.comiglori.menu.repositorio.ProductoRepository;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

/** Pruebas de las reglas de los productos. Los repositorios se simulan con Mockito, sin tocar la base. */
class ProductoServiceTest {

    private ProductoRepository productos;
    private FotoService fotos;
    private ProductoService servicio;

    @BeforeEach
    void crearServicio() {
        productos = mock(ProductoRepository.class);
        fotos = mock(FotoService.class);
        servicio = new ProductoService(productos, mock(CategoriaRepository.class), fotos);
    }

    private Producto producto(int id, String imagen) {
        Producto producto = mock(Producto.class);
        when(producto.getId()).thenReturn(id);
        when(producto.getImagen()).thenReturn(imagen);
        return producto;
    }

    @Test
    void noEliminaUnProductoQueYaSeVendio() {
        Producto vendido = producto(7, "./fotos/a.png");
        when(productos.contarVentas(7)).thenReturn(3L);

        assertThat(servicio.eliminar(vendido)).isFalse();
        verify(productos, never()).deleteById(7);
        verify(fotos, never()).borrar("./fotos/a.png");
    }

    @Test
    void eliminaUnProductoSinVentasYSuFoto() {
        Producto nuevo = producto(8, "./fotos/b.png");
        when(productos.contarVentas(8)).thenReturn(0L);

        assertThat(servicio.eliminar(nuevo)).isTrue();
        verify(productos).deleteById(8);
        verify(fotos).borrar("./fotos/b.png");
    }

    @Test
    void stockFueraDeRangoNoSeActualiza() {
        when(productos.sumarStock(1, -1, ProductoService.STOCK_MAXIMO)).thenReturn(0);
        assertThat(servicio.sumarStock(1, -1)).isFalse();
    }

    @Test
    void identificadoresInvalidosNoConsultanLaBase() {
        assertThat(servicio.buscar("abc")).isNull();
        assertThat(servicio.buscar("0")).isNull();
        assertThat(servicio.buscar("-5")).isNull();
        verify(productos, never()).buscarConCategoria(0);
    }

    @Test
    void nombreRepetidoSoloSiLoUsaOtroProducto() {
        Producto existente = producto(4, null);
        when(productos.findByNombre("Arepa con carne")).thenReturn(Optional.of(existente));

        assertThat(servicio.nombreRepetido("Arepa con carne", null)).isTrue();
        assertThat(servicio.nombreRepetido("Arepa con carne", 4)).isFalse();
    }
}
