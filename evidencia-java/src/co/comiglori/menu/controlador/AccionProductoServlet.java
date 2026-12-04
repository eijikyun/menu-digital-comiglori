package co.comiglori.menu.controlador;

import co.comiglori.menu.util.ValidadorProducto;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.SQLException;

/**
 * Acciones de la lista: cambiar stock, habilitar o inhabilitar y eliminar. Solo aceptan POST porque
 * cambian datos; un GET a estas direcciones responde 405.
 */
@WebServlet(name = "AccionProductoServlet",
        urlPatterns = {"/productos/stock", "/productos/estado", "/productos/eliminar"})
public class AccionProductoServlet extends ServletBase {

    private static final long serialVersionUID = 1L;

    /** Motivo por el que una acción no se pudo hacer. */
    private record Fallo(int codigo, String mensaje) {
    }

    @Override
    protected void doPost(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws ServletException, IOException {
        try {
            Integer id = ValidadorProducto.aEntero(peticion.getParameter("id"));
            if (id == null || productoDAO.buscarPorId(id) == null) {
                mostrarFallo(peticion, respuesta,
                        new Fallo(HttpServletResponse.SC_NOT_FOUND, "El producto no existe"));
                return;
            }
            String codigoAviso;
            Fallo fallo;
            switch (peticion.getServletPath()) {
                case "/productos/stock" -> {
                    codigoAviso = "stock";
                    fallo = cambiarStock(peticion, id);
                }
                case "/productos/estado" -> {
                    codigoAviso = "estado";
                    fallo = cambiarEstado(peticion, id);
                }
                default -> {
                    codigoAviso = "eliminado";
                    fallo = eliminar(id);
                }
            }
            if (fallo == null) {
                volverALista(peticion, respuesta, codigoAviso);
            } else {
                mostrarFallo(peticion, respuesta, fallo);
            }
        } catch (SQLException error) {
            responderFallo(peticion, respuesta, error);
        }
    }

    private void mostrarFallo(HttpServletRequest peticion, HttpServletResponse respuesta, Fallo fallo)
            throws ServletException, IOException, SQLException {
        respuesta.setStatus(fallo.codigo());
        mostrarLista(peticion, respuesta, fallo.mensaje());
    }

    /** Con delta suma o resta unidades, con stock fija el valor. Devuelve null si se aplicó. */
    private Fallo cambiarStock(HttpServletRequest peticion, int id) throws SQLException {
        String delta = peticion.getParameter("delta");
        String stock = peticion.getParameter("stock");
        if ((delta != null) == (stock != null)) {
            return datoInvalido("Envía solo delta para sumar o restar, o solo stock para fijar el valor");
        }
        if (delta != null) {
            return sumarStock(id, ValidadorProducto.aEntero(delta));
        }
        Integer valor = ValidadorProducto.aEntero(stock);
        if (valor == null || valor < 0 || valor > ValidadorProducto.STOCK_MAXIMO) {
            return datoInvalido("El stock debe ser un entero entre 0 y " + ValidadorProducto.STOCK_MAXIMO);
        }
        productoDAO.fijarStock(id, valor);
        return null;
    }

    private Fallo sumarStock(int id, Integer delta) throws SQLException {
        if (delta == null || Math.abs((long) delta) > ValidadorProducto.STOCK_MAXIMO) {
            return datoInvalido("El cambio de stock debe ser un número entero");
        }
        if (delta == 0) {
            return datoInvalido("El cambio de stock no puede ser 0");
        }
        if (!productoDAO.ajustarStock(id, delta)) {
            return new Fallo(HttpServletResponse.SC_CONFLICT, "El stock no puede quedar por debajo de 0");
        }
        return null;
    }

    private Fallo cambiarEstado(HttpServletRequest peticion, int id) throws SQLException {
        String activo = String.valueOf(peticion.getParameter("activo"));
        boolean habilitar = activo.equals("true") || activo.equals("1");
        if (!habilitar && !activo.equals("false") && !activo.equals("0")) {
            return datoInvalido("El estado debe ser true o false");
        }
        productoDAO.cambiarEstado(id, habilitar);
        return null;
    }

    /** Solo borra un producto que nunca se vendió. */
    private Fallo eliminar(int id) throws SQLException {
        if (productoDAO.contarVentas(id) > 0) {
            return new Fallo(HttpServletResponse.SC_CONFLICT,
                    "El producto ya tiene ventas y no se puede borrar, inhabilítalo");
        }
        productoDAO.eliminar(id);
        return null;
    }

    private Fallo datoInvalido(String mensaje) {
        return new Fallo(HttpServletResponse.SC_BAD_REQUEST, mensaje);
    }
}
