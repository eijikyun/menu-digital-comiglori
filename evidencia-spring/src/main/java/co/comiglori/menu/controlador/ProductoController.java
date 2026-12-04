package co.comiglori.menu.controlador;

import co.comiglori.menu.modelo.Categoria;
import co.comiglori.menu.modelo.Producto;
import co.comiglori.menu.servicio.ProductoService;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

/** Recibe las peticiones del módulo de productos, pide los datos al servicio y elige la vista. */
@Controller
public class ProductoController {

    private static final int LARGO_BUSQUEDA = 100;

    /** Los avisos se piden por código, así nunca se muestra un texto escrito por otra persona. */
    private static final Map<String, String> AVISOS = Map.of(
            "creado", "Producto creado",
            "actualizado", "Producto actualizado",
            "stock", "Stock actualizado",
            "habilitado", "Producto habilitado",
            "inhabilitado", "Producto inhabilitado",
            "eliminado", "Producto eliminado");
    private static final Map<String, String> ERRORES = Map.of(
            "no-existe", "El producto no existe",
            "dato", "El dato enviado no es válido",
            "limite", "El stock no puede quedar por debajo de 0 ni pasar de 100000",
            "con-ventas", "El producto ya tiene ventas y no se puede borrar, inhabilítalo");

    private final ProductoService servicio;

    public ProductoController(ProductoService servicio) {
        this.servicio = servicio;
    }

    @GetMapping("/")
    public String inicio() {
        return "redirect:/productos";
    }

    /** Muestra la lista agrupada por categoría, con los filtros que llegan en la dirección. */
    @GetMapping("/productos")
    public String listar(@RequestParam(name = "q", defaultValue = "") String q,
            @RequestParam(name = "categoria", defaultValue = "") String categoria,
            @RequestParam(name = "estado", defaultValue = "todos") String estado,
            @RequestParam(name = "aviso", defaultValue = "") String aviso,
            @RequestParam(name = "error", defaultValue = "") String error,
            @RequestParam(name = "modo", defaultValue = "") String modo,
            Model modelo) {
        modelo.addAttribute("aviso", AVISOS.get(aviso));
        modelo.addAttribute("error", ERRORES.get(error));
        modelo.addAttribute("eliminando", modo.equals("eliminar"));
        String texto = q.strip();
        if (texto.length() > LARGO_BUSQUEDA) {
            texto = texto.substring(0, LARGO_BUSQUEDA);
        }
        Integer idCategoria = aIdentificador(categoria);
        if (!estado.equals("activos") && !estado.equals("inactivos")) {
            estado = "todos";
        }

        List<Producto> productos = servicio.listar(texto, idCategoria, estado);
        List<Categoria> categorias = servicio.listarCategorias();
        modelo.addAttribute("total", productos.size());
        modelo.addAttribute("grupos", servicio.agrupar(productos, categorias));
        modelo.addAttribute("categorias", categorias);
        modelo.addAttribute("filtroTexto", texto);
        modelo.addAttribute("filtroCategoria", idCategoria);
        modelo.addAttribute("filtroEstado", estado);
        modelo.addAttribute("stockCritico", ProductoService.STOCK_CRITICO);
        return "productos";
    }

    /** Devuelve el número escrito, o null si el texto no es un identificador; así no se filtra por categoría. */
    private Integer aIdentificador(String texto) {
        return texto.matches("[1-9]\\d{0,8}") ? Integer.valueOf(texto) : null;
    }
}
