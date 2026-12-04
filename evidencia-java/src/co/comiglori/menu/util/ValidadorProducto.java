package co.comiglori.menu.util;

import co.comiglori.menu.modelo.Producto;
import java.math.BigInteger;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * Revisa los datos de un producto con las mismas reglas y mensajes del proyecto en Node.js.
 * No consulta la base de datos.
 */
public final class ValidadorProducto {

    public static final List<String> TIPOS = List.of("Arepa", "Bebida", "Simple");
    public static final int PRECIO_MAXIMO = 1_000_000;
    public static final int STOCK_MAXIMO = 100_000;
    /** A partir de estas unidades el stock se resalta en rojo. */
    public static final int STOCK_CRITICO = 5;

    /** Letras con tilde, números, espacio y algunos signos; no deja pasar etiquetas como script. */
    private static final Pattern TEXTO_CORTO = Pattern.compile("[\\p{L}\\p{N} .,'&-]+");
    private static final Pattern ENTERO = Pattern.compile("-?\\d+");

    private ValidadorProducto() {
    }

    /**
     * Convierte un texto en número entero.
     *
     * @param texto lo que escribió el usuario
     * @return el entero, o null si el texto no es un entero
     */
    public static Integer aEntero(String texto) {
        if (texto == null || !ENTERO.matcher(texto.strip()).matches()) {
            return null;
        }
        // Un número demasiado grande se recorta al límite de int para que lo rechace la regla de rango
        BigInteger numero = new BigInteger(texto.strip());
        return numero.max(BigInteger.valueOf(Integer.MIN_VALUE))
                .min(BigInteger.valueOf(Integer.MAX_VALUE))
                .intValue();
    }

    /**
     * Revisa los campos del formulario y llena el producto con los valores limpios.
     *
     * @param campos   texto escrito en cada campo del formulario
     * @param imagenes rutas de las imágenes que se pueden elegir
     * @param producto objeto que recibe los datos limpios
     * @return un mensaje por cada campo incorrecto, en el orden del formulario
     */
    public static Map<String, String> validar(Map<String, String> campos, List<String> imagenes, Producto producto) {
        String nombre = limpiar(campos.get("nombre"));
        String descripcion = limpiar(campos.get("descripcion"));
        String subcategoria = limpiar(campos.get("subcategoria"));
        String tipo = limpiar(campos.get("tipo")).isEmpty() ? "Simple" : limpiar(campos.get("tipo"));
        String imagen = limpiar(campos.get("imagen"));
        Integer precio = aEntero(campos.get("precio"));
        // Un campo de stock vacío se toma como 0; cualquier otro texto que no sea un entero es un error
        String stockEscrito = campos.get("stock");
        Integer stock = stockEscrito == null || stockEscrito.isEmpty() ? Integer.valueOf(0) : aEntero(stockEscrito);
        Integer idCategoria = aEntero(campos.get("idCategoria"));

        Map<String, String> errores = new LinkedHashMap<>();
        agregar(errores, "nombre", errorDeNombre(nombre));
        agregar(errores, "descripcion",
                descripcion.length() > 255 ? "La descripción no puede pasar de 255 caracteres" : null);
        agregar(errores, "subcategoria", errorDeSubcategoria(subcategoria));
        agregar(errores, "tipo", TIPOS.contains(tipo) ? null : "El tipo debe ser " + String.join(", ", TIPOS));
        agregar(errores, "precio", errorDePrecio(precio));
        agregar(errores, "stock", errorDeStock(stock));
        agregar(errores, "imagen", errorDeImagen(imagen, imagenes));
        agregar(errores, "idCategoria", idCategoria == null || idCategoria < 1 ? "Elige una categoría" : null);

        producto.setNombre(nombre);
        producto.setDescripcion(descripcion.isEmpty() ? null : descripcion);
        producto.setSubcategoria(subcategoria.isEmpty() ? null : subcategoria);
        producto.setTipo(tipo);
        producto.setPrecio(precio == null ? 0 : precio);
        producto.setStock(stock == null ? 0 : stock);
        producto.setImagen(imagen);
        producto.setIdCategoria(idCategoria == null ? 0 : idCategoria);
        return errores;
    }

    private static String limpiar(String texto) {
        return texto == null ? "" : texto.strip();
    }

    private static void agregar(Map<String, String> errores, String campo, String mensaje) {
        if (mensaje != null) {
            errores.put(campo, mensaje);
        }
    }

    private static String errorDeNombre(String nombre) {
        if (nombre.length() < 2 || nombre.length() > 100) {
            return "El nombre debe tener entre 2 y 100 caracteres";
        }
        return TEXTO_CORTO.matcher(nombre).matches()
                ? null : "El nombre solo puede tener letras, números y los signos . , ' & -";
    }

    private static String errorDeSubcategoria(String subcategoria) {
        if (subcategoria.isEmpty()) {
            return null;
        }
        boolean valida = subcategoria.length() <= 50 && TEXTO_CORTO.matcher(subcategoria).matches();
        return valida ? null : "La subcategoría debe tener letras y máximo 50 caracteres";
    }

    private static String errorDePrecio(Integer precio) {
        if (precio == null) {
            return "El precio debe ser un número entero en pesos";
        }
        if (precio <= 0 || precio > PRECIO_MAXIMO) {
            return "El precio debe ser mayor que 0 y no pasar de " + PRECIO_MAXIMO;
        }
        return null;
    }

    private static String errorDeStock(Integer stock) {
        if (stock == null) {
            return "El stock debe ser un número entero";
        }
        if (stock < 0 || stock > STOCK_MAXIMO) {
            return "El stock debe estar entre 0 y " + STOCK_MAXIMO;
        }
        return null;
    }

    private static String errorDeImagen(String imagen, List<String> imagenes) {
        if (imagen.isEmpty()) {
            return "Elige una imagen para el producto";
        }
        return imagenes.contains(imagen) ? null : "La imagen elegida no existe en el menú";
    }
}
