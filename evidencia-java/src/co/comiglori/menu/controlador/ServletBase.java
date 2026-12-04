package co.comiglori.menu.controlador;

import co.comiglori.menu.dao.ProductoDAO;
import co.comiglori.menu.modelo.Categoria;
import co.comiglori.menu.modelo.Producto;
import co.comiglori.menu.util.ValidadorProducto;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.SQLException;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Lo que comparten los dos servlets: mostrar la lista, redirigir y responder errores. */
public abstract class ServletBase extends HttpServlet {

    private static final long serialVersionUID = 1L;
    private static final String CARPETA_VISTAS = "/WEB-INF/vistas/";

    /** Los avisos se piden por código, así nunca se muestra un texto escrito por otra persona. */
    private static final Map<String, String> AVISOS = Map.of(
            "creado", "Producto creado",
            "actualizado", "Producto actualizado",
            "stock", "Stock actualizado",
            "estado", "Estado actualizado",
            "eliminado", "Producto eliminado");

    protected final transient ProductoDAO productoDAO = new ProductoDAO();

    /**
     * Consulta los productos con los filtros de la dirección y muestra la lista agrupada por categoría.
     *
     * @param peticion  petición con q, categoria, estado y aviso
     * @param respuesta respuesta
     * @param error     mensaje de error que se muestra arriba, o null
     */
    protected void mostrarLista(HttpServletRequest peticion, HttpServletResponse respuesta, String error)
            throws ServletException, IOException, SQLException {
        String texto = peticion.getParameter("q") == null ? "" : peticion.getParameter("q").strip();
        if (texto.length() > 100) {
            texto = texto.substring(0, 100);
        }
        Integer idCategoria = ValidadorProducto.aEntero(peticion.getParameter("categoria"));
        String estado = peticion.getParameter("estado");
        if (!"activos".equals(estado) && !"inactivos".equals(estado)) {
            estado = "todos";
        }

        List<Producto> productos = productoDAO.listar(texto, idCategoria, estado);
        List<Categoria> categorias = productoDAO.listarCategorias();
        Map<Categoria, List<Producto>> grupos = new LinkedHashMap<>();
        for (Categoria categoria : categorias) {
            List<Producto> delGrupo = productos.stream()
                    .filter(producto -> producto.getIdCategoria() == categoria.getId())
                    .toList();
            if (!delGrupo.isEmpty()) {
                grupos.put(categoria, delGrupo);
            }
        }

        String codigoAviso = peticion.getParameter("aviso");
        peticion.setAttribute("total", productos.size());
        peticion.setAttribute("grupos", grupos);
        peticion.setAttribute("categorias", categorias);
        peticion.setAttribute("filtroTexto", texto);
        peticion.setAttribute("filtroCategoria", idCategoria);
        peticion.setAttribute("filtroEstado", estado);
        peticion.setAttribute("stockCritico", ValidadorProducto.STOCK_CRITICO);
        peticion.setAttribute("aviso", codigoAviso == null ? null : AVISOS.get(codigoAviso));
        peticion.setAttribute("error", error);
        mostrarVista(peticion, respuesta, "productos.jsp");
    }

    /** Entrega la petición a un JSP. Los JSP están en WEB-INF, así no se pueden abrir directamente. */
    protected void mostrarVista(HttpServletRequest peticion, HttpServletResponse respuesta, String vista)
            throws ServletException, IOException {
        peticion.getRequestDispatcher(CARPETA_VISTAS + vista).forward(peticion, respuesta);
    }

    /** Muestra la página de error con el código HTTP indicado. */
    protected void mostrarError(HttpServletRequest peticion, HttpServletResponse respuesta, int codigo,
            String titulo, String mensaje) throws ServletException, IOException {
        respuesta.setStatus(codigo);
        peticion.setAttribute("tituloError", titulo);
        peticion.setAttribute("mensajeError", mensaje);
        mostrarVista(peticion, respuesta, "error.jsp");
    }

    /** Anota el fallo de base de datos en el log y responde sin mostrar detalles internos. */
    protected void responderFallo(HttpServletRequest peticion, HttpServletResponse respuesta, SQLException error)
            throws ServletException, IOException {
        log("Error de base de datos", error);
        mostrarError(peticion, respuesta, HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "Error",
                "Ocurrió un error en el servidor, intenta de nuevo");
    }

    /** Redirige a la lista con 303 después de un POST correcto, así recargar no repite la acción. */
    protected void volverALista(HttpServletRequest peticion, HttpServletResponse respuesta, String codigoAviso) {
        respuesta.setStatus(HttpServletResponse.SC_SEE_OTHER);
        respuesta.setHeader("Location", peticion.getContextPath() + "/productos?aviso=" + codigoAviso);
    }
}
