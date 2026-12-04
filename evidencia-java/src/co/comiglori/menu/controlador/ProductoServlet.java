package co.comiglori.menu.controlador;

import co.comiglori.menu.modelo.Producto;
import co.comiglori.menu.util.ValidadorProducto;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

/** Consultar, crear y editar productos. doGet muestra la lista y los formularios; doPost guarda. */
@WebServlet(name = "ProductoServlet", urlPatterns = {"", "/productos", "/productos/nuevo", "/productos/editar"})
public class ProductoServlet extends ServletBase {

    private static final long serialVersionUID = 1L;
    private static final String CARPETA_IMAGENES = "/assets/productos/";
    /** Fotos jpg o png que no son de categorías, perfiles, iconos ni fondos. */
    private static final Pattern IMAGEN_DE_PRODUCTO =
            Pattern.compile("(?!(cat|perfil|icono|fondo)-).*\\.(?i:jpg|png)");
    private static final List<String> CAMPOS = List.of(
            "nombre", "descripcion", "subcategoria", "tipo", "precio", "stock", "imagen", "idCategoria");

    @Override
    protected void doGet(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws ServletException, IOException {
        try {
            switch (peticion.getServletPath()) {
                case "/productos" -> mostrarLista(peticion, respuesta, null);
                case "/productos/nuevo" -> mostrarFormulario(peticion, respuesta,
                        null, Map.of("tipo", "Simple", "stock", "0"), Map.of());
                case "/productos/editar" -> mostrarEdicion(peticion, respuesta);
                // Dirección raíz de la aplicación
                default -> respuesta.sendRedirect(peticion.getContextPath() + "/productos");
            }
        } catch (SQLException error) {
            responderFallo(peticion, respuesta, error);
        }
    }

    @Override
    protected void doPost(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws ServletException, IOException {
        try {
            switch (peticion.getServletPath()) {
                case "/productos" -> crear(peticion, respuesta);
                case "/productos/editar" -> actualizar(peticion, respuesta);
                default -> respuesta.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED);
            }
        } catch (SQLException error) {
            responderFallo(peticion, respuesta, error);
        }
    }

    private void crear(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws ServletException, IOException, SQLException {
        Map<String, String> valores = leerCampos(peticion);
        Producto producto = new Producto();
        Map<String, String> errores = ValidadorProducto.validar(valores, listarImagenes(), producto);
        int codigo = revisarReglas(producto, errores, null);
        if (!errores.isEmpty()) {
            respuesta.setStatus(codigo);
            mostrarFormulario(peticion, respuesta, null, valores, errores);
            return;
        }
        productoDAO.insertar(producto);
        volverALista(peticion, respuesta, "creado");
    }

    private void actualizar(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws ServletException, IOException, SQLException {
        Producto actual = buscarSolicitado(peticion);
        if (actual == null) {
            mostrarNoEncontrado(peticion, respuesta);
            return;
        }
        Map<String, String> valores = leerCampos(peticion);
        Producto producto = new Producto();
        producto.setId(actual.getId());
        Map<String, String> errores = ValidadorProducto.validar(valores, listarImagenes(), producto);
        int codigo = revisarReglas(producto, errores, actual.getId());
        if (!errores.isEmpty()) {
            respuesta.setStatus(codigo);
            mostrarFormulario(peticion, respuesta, actual, valores, errores);
            return;
        }
        productoDAO.actualizar(producto);
        volverALista(peticion, respuesta, "actualizado");
    }

    private void mostrarEdicion(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws ServletException, IOException, SQLException {
        Producto producto = buscarSolicitado(peticion);
        if (producto == null) {
            mostrarNoEncontrado(peticion, respuesta);
            return;
        }
        Map<String, String> valores = new HashMap<>();
        valores.put("nombre", producto.getNombre());
        valores.put("descripcion", producto.getDescripcion());
        valores.put("subcategoria", producto.getSubcategoria());
        valores.put("tipo", producto.getTipo());
        valores.put("precio", String.valueOf(producto.getPrecio()));
        valores.put("stock", String.valueOf(producto.getStock()));
        valores.put("imagen", producto.getImagen());
        valores.put("idCategoria", String.valueOf(producto.getIdCategoria()));
        mostrarFormulario(peticion, respuesta, producto, valores, Map.of());
    }

    /** Muestra el formulario vacío para crear, o con los datos escritos o guardados para editar. */
    private void mostrarFormulario(HttpServletRequest peticion, HttpServletResponse respuesta, Producto producto,
            Map<String, String> valores, Map<String, String> errores)
            throws ServletException, IOException, SQLException {
        peticion.setAttribute("producto", producto);
        peticion.setAttribute("valores", valores);
        peticion.setAttribute("errores", errores);
        peticion.setAttribute("categorias", productoDAO.listarCategorias());
        peticion.setAttribute("imagenes", listarImagenes());
        peticion.setAttribute("tipos", ValidadorProducto.TIPOS);
        mostrarVista(peticion, respuesta, "formulario.jsp");
    }

    private void mostrarNoEncontrado(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws ServletException, IOException {
        mostrarError(peticion, respuesta, HttpServletResponse.SC_NOT_FOUND, "No encontrado",
                "El producto no existe");
    }

    /** Busca el producto del parámetro id; devuelve null si el id no es un número o no existe. */
    private Producto buscarSolicitado(HttpServletRequest peticion) throws SQLException {
        Integer id = ValidadorProducto.aEntero(peticion.getParameter("id"));
        return id == null ? null : productoDAO.buscarPorId(id);
    }

    private Map<String, String> leerCampos(HttpServletRequest peticion) {
        Map<String, String> valores = new HashMap<>();
        for (String campo : CAMPOS) {
            valores.put(campo, peticion.getParameter(campo));
        }
        return valores;
    }

    /**
     * Reglas que necesitan la base de datos: la categoría existe y el nombre no se repite.
     *
     * @return 409 si el único error es un nombre repetido, 400 en los demás casos
     */
    private int revisarReglas(Producto producto, Map<String, String> errores, Integer idActual)
            throws SQLException {
        if (!errores.containsKey("idCategoria") && !productoDAO.existeCategoria(producto.getIdCategoria())) {
            errores.put("idCategoria", "La categoría no existe");
        }
        boolean repetido = false;
        if (!errores.containsKey("nombre")) {
            Integer idIgual = productoDAO.buscarIdPorNombre(producto.getNombre());
            if (idIgual != null && !idIgual.equals(idActual)) {
                errores.put("nombre", "Ya existe un producto con ese nombre");
                repetido = true;
            }
        }
        return repetido && errores.size() == 1
                ? HttpServletResponse.SC_CONFLICT : HttpServletResponse.SC_BAD_REQUEST;
    }

    /** Rutas de las fotos de productos que vienen dentro de la aplicación. */
    private List<String> listarImagenes() {
        return getServletContext().getResourcePaths(CARPETA_IMAGENES).stream()
                .map(ruta -> ruta.substring(CARPETA_IMAGENES.length()))
                .filter(archivo -> IMAGEN_DE_PRODUCTO.matcher(archivo).matches())
                .sorted()
                .map(archivo -> "." + CARPETA_IMAGENES + archivo)
                .toList();
    }
}
