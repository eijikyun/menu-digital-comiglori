package co.comiglori.menu.controlador;

import co.comiglori.menu.modelo.Producto;
import co.comiglori.menu.servicio.ProductoService;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

/**
 * Acciones del inventario: cambiar stock, habilitar o inhabilitar y eliminar. Solo aceptan POST porque
 * cambian datos. Después de cada una se vuelve a la lista con un aviso o un error.
 */
@Controller
public class AccionController {

    private final ProductoService servicio;

    public AccionController(ProductoService servicio) {
        this.servicio = servicio;
    }

    /** Suma o resta una unidad con los botones de la tarjeta. */
    @PostMapping("/productos/stock")
    public String cambiarStock(@RequestParam(name = "id", defaultValue = "") String id,
            @RequestParam(name = "delta", defaultValue = "") String delta,
            Filtros filtros, RedirectAttributes direccion) {
        Producto producto = servicio.buscar(id);
        if (producto == null) {
            return volver(direccion, filtros, "error", "no-existe");
        }
        if (!delta.equals("1") && !delta.equals("-1")) {
            return volver(direccion, filtros, "error", "dato");
        }
        boolean cambiado = servicio.sumarStock(producto.getId(), Integer.parseInt(delta));
        String vista = cambiado ? volver(direccion, filtros, "aviso", "stock")
                : volver(direccion, filtros, "error", "limite");
        // El ancla hace que el navegador vuelva a la tarjeta y no al inicio de la página.
        return vista + "#producto-" + producto.getId();
    }

    @PostMapping("/productos/estado")
    public String cambiarEstado(@RequestParam(name = "id", defaultValue = "") String id,
            @RequestParam(name = "activo", defaultValue = "") String activo,
            Filtros filtros, RedirectAttributes direccion) {
        Producto producto = servicio.buscar(id);
        if (producto == null) {
            return volver(direccion, filtros, "error", "no-existe");
        }
        if (!activo.equals("true") && !activo.equals("false")) {
            return volver(direccion, filtros, "error", "dato");
        }
        boolean habilitar = activo.equals("true");
        servicio.cambiarEstado(producto.getId(), habilitar);
        return volver(direccion, filtros, "aviso", habilitar ? "habilitado" : "inhabilitado");
    }

    /** Solo borra un producto que nunca se vendió. */
    @PostMapping("/productos/eliminar")
    public String eliminar(@RequestParam(name = "id", defaultValue = "") String id,
            Filtros filtros, RedirectAttributes direccion) {
        Producto producto = servicio.buscar(id);
        if (producto == null) {
            return volver(direccion, filtros, "error", "no-existe");
        }
        return servicio.eliminar(producto) ? volver(direccion, filtros, "aviso", "eliminado")
                : volver(direccion, filtros, "error", "con-ventas");
    }

    /** Redirige a la lista sin perder los filtros que se estaban usando. */
    private String volver(RedirectAttributes direccion, Filtros filtros, String nombre, String codigo) {
        filtros.copiarEn(direccion);
        direccion.addAttribute(nombre, codigo);
        return "redirect:/productos";
    }

    /** Filtros de la lista que cada formulario envía escondidos. */
    public record Filtros(String q, String categoria, String estado, String modo) {

        void copiarEn(RedirectAttributes direccion) {
            copiar(direccion, "q", q);
            copiar(direccion, "categoria", categoria);
            copiar(direccion, "estado", estado);
            copiar(direccion, "modo", modo);
        }

        private static void copiar(RedirectAttributes direccion, String nombre, String valor) {
            if (valor != null && !valor.isEmpty()) {
                direccion.addAttribute(nombre, valor);
            }
        }
    }
}
