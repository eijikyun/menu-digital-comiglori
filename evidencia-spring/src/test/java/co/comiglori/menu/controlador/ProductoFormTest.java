package co.comiglori.menu.controlador;

import static org.assertj.core.api.Assertions.assertThat;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import java.math.BigDecimal;
import java.util.Set;
import java.util.stream.Collectors;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

/** Pruebas de las validaciones del formulario de producto, sin base de datos. */
class ProductoFormTest {

    private static Validator validador;

    @BeforeAll
    static void crearValidador() {
        validador = Validation.buildDefaultValidatorFactory().getValidator();
    }

    /** Formulario con todos los datos bien, que cada prueba daña en un solo campo. */
    private ProductoForm formValido() {
        ProductoForm form = new ProductoForm();
        form.setNombre("Arepa de chócolo");
        form.setDescripcion("Arepa dulce de maíz tierno");
        form.setSubcategoria("Rellenas");
        form.setTipo("Arepa");
        form.setPrecio(new BigDecimal("4000"));
        form.setStock(6);
        form.setIdCategoria(1);
        return form;
    }

    /** Devuelve los mensajes de error del campo indicado. */
    private Set<String> errores(ProductoForm form, String campo) {
        return validador.validate(form).stream()
                .filter(error -> error.getPropertyPath().toString().equals(campo))
                .map(ConstraintViolation::getMessage)
                .collect(Collectors.toSet());
    }

    @Test
    void formularioCorrectoNoTieneErrores() {
        assertThat(validador.validate(formValido())).isEmpty();
    }

    @Test
    void nombreDebeTenerEntre2y100Caracteres() {
        ProductoForm form = formValido();
        form.setNombre("A");
        assertThat(errores(form, "nombre")).contains("El nombre debe tener entre 2 y 100 caracteres");
        form.setNombre("a".repeat(101));
        assertThat(errores(form, "nombre")).contains("El nombre debe tener entre 2 y 100 caracteres");
    }

    @Test
    void nombreNoAceptaEtiquetasNiSignosRaros() {
        ProductoForm form = formValido();
        form.setNombre("<script>");
        assertThat(errores(form, "nombre")).isNotEmpty();
    }

    @Test
    void descripcionMaximo255Caracteres() {
        ProductoForm form = formValido();
        form.setDescripcion("a".repeat(256));
        assertThat(errores(form, "descripcion")).contains("La descripción no puede pasar de 255 caracteres");
    }

    @Test
    void tipoSoloArepaBebidaOSimple() {
        ProductoForm form = formValido();
        form.setTipo("Otro");
        assertThat(errores(form, "tipo")).contains("El tipo debe ser Arepa, Bebida o Simple");
    }

    @Test
    void precioDebeEstarEntre1y1000000() {
        ProductoForm form = formValido();
        form.setPrecio(BigDecimal.ZERO);
        assertThat(errores(form, "precio")).contains("El precio debe ser mayor que 0");
        form.setPrecio(new BigDecimal("1000001"));
        assertThat(errores(form, "precio")).contains("El precio no puede pasar de 1000000");
    }

    @Test
    void precioConservaHastaDosDecimales() {
        ProductoForm form = formValido();
        form.setPrecio(new BigDecimal("4500.50"));
        assertThat(errores(form, "precio")).isEmpty();
        form.setPrecio(new BigDecimal("4500.555"));
        assertThat(errores(form, "precio")).contains("El precio puede tener máximo 2 decimales");
    }

    @Test
    void stockEntre0y100000() {
        ProductoForm form = formValido();
        form.setStock(-1);
        assertThat(errores(form, "stock")).contains("El stock no puede ser negativo");
        form.setStock(100_001);
        assertThat(errores(form, "stock")).contains("El stock no puede pasar de 100000");
    }
}
