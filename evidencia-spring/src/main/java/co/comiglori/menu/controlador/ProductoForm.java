package co.comiglori.menu.controlador;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

/** Lo que se escribe en el formulario de producto. Las anotaciones son las validaciones de cada campo. */
public class ProductoForm {

    /** Letras con tilde, números, espacio y algunos signos; no deja pasar etiquetas como script. */
    private static final String TEXTO_CORTO = "[\\p{L}\\p{N} .,'&-]*";

    @NotNull(message = "El nombre debe tener entre 2 y 100 caracteres")
    @Size(min = 2, max = 100, message = "El nombre debe tener entre 2 y 100 caracteres")
    @Pattern(regexp = TEXTO_CORTO, message = "El nombre solo puede tener letras, números y los signos . , ' & -")
    private String nombre;

    @Size(max = 255, message = "La descripción no puede pasar de 255 caracteres")
    private String descripcion;

    @Size(max = 50, message = "La subcategoría debe tener máximo 50 caracteres")
    @Pattern(regexp = TEXTO_CORTO,
            message = "La subcategoría solo puede tener letras, números y los signos . , ' & -")
    private String subcategoria;

    @NotNull(message = "Elige un tipo")
    @Pattern(regexp = "Arepa|Bebida|Simple", message = "El tipo debe ser Arepa, Bebida o Simple")
    private String tipo = "Simple";

    /** BigDecimal, igual que el DECIMAL(10,2) de la base, para no perder los centavos. */
    @NotNull(message = "Escribe el precio en pesos")
    @DecimalMin(value = "1", message = "El precio debe ser mayor que 0")
    @DecimalMax(value = "1000000", message = "El precio no puede pasar de 1000000")
    @Digits(integer = 7, fraction = 2, message = "El precio puede tener máximo 2 decimales")
    private BigDecimal precio;

    /** Un stock vacío se toma como 0. */
    @Min(value = 0, message = "El stock no puede ser negativo")
    @Max(value = 100_000, message = "El stock no puede pasar de 100000")
    private Integer stock;

    @NotNull(message = "Elige una categoría")
    private Integer idCategoria;

    /** Solo sirve para mostrar el error de la foto; la ruta guardada no se recibe del navegador. */
    private String imagen;

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getSubcategoria() {
        return subcategoria;
    }

    public void setSubcategoria(String subcategoria) {
        this.subcategoria = subcategoria;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public BigDecimal getPrecio() {
        return precio;
    }

    public void setPrecio(BigDecimal precio) {
        this.precio = precio;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public Integer getIdCategoria() {
        return idCategoria;
    }

    public void setIdCategoria(Integer idCategoria) {
        this.idCategoria = idCategoria;
    }

    public String getImagen() {
        return imagen;
    }

    public void setImagen(String imagen) {
        this.imagen = imagen;
    }
}
