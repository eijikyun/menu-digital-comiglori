package co.comiglori.menu.servicio;

import co.comiglori.menu.modelo.Categoria;
import co.comiglori.menu.modelo.Producto;
import co.comiglori.menu.repositorio.CategoriaRepository;
import co.comiglori.menu.repositorio.ProductoRepository;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

/** Reglas del módulo de productos. El controlador la usa y ella usa los repositorios. */
@Service
public class ProductoService {

    /** A partir de estas unidades el stock se resalta en rojo. */
    public static final int STOCK_CRITICO = 5;

    private final ProductoRepository productos;
    private final CategoriaRepository categorias;

    /** Spring entrega los repositorios al crear el servicio: es la inyección de dependencias. */
    public ProductoService(ProductoRepository productos, CategoriaRepository categorias) {
        this.productos = productos;
        this.categorias = categorias;
    }

    /**
     * Consulta productos con filtros opcionales.
     *
     * @param texto       parte del nombre, o vacío
     * @param idCategoria categoría, o null para todas
     * @param estado      activos, inactivos o todos
     * @return productos ordenados por identificador
     */
    public List<Producto> listar(String texto, Integer idCategoria, String estado) {
        // Los signos % y _ del texto se buscan tal cual, no como comodines
        String textoSeguro = texto.replaceAll("([!%_])", "!$1");
        Boolean activo = switch (estado) {
            case "activos" -> true;
            case "inactivos" -> false;
            default -> null;
        };
        return productos.buscar(textoSeguro, idCategoria, activo);
    }

    /**
     * Busca un producto por el identificador que llega en la dirección.
     *
     * @return el producto, o null si el texto no es un número o no existe
     */
    public Producto buscar(String id) {
        if (!id.matches("[1-9]\\d{0,8}")) {
            return null;
        }
        return productos.buscarConCategoria(Integer.valueOf(id)).orElse(null);
    }

    /** Categoría activa con ese identificador, o null. */
    public Categoria buscarCategoria(Integer id) {
        return categorias.findById(id).filter(Categoria::isActivo).orElse(null);
    }

    /** Indica si otro producto distinto de idActual ya usa el nombre. */
    public boolean nombreRepetido(String nombre, Integer idActual) {
        return productos.findByNombre(nombre).filter(otro -> !otro.getId().equals(idActual)).isPresent();
    }

    /** Inserta el producto si es nuevo o lo actualiza si ya existe. */
    public void guardar(Producto producto) {
        productos.save(producto);
    }

    public List<Categoria> listarCategorias() {
        return categorias.findByActivoTrueOrderById();
    }

    /** Agrupa los productos por categoría, sin incluir las categorías que quedan vacías. */
    public Map<Categoria, List<Producto>> agrupar(List<Producto> lista, List<Categoria> todas) {
        Map<Categoria, List<Producto>> grupos = new LinkedHashMap<>();
        for (Categoria categoria : todas) {
            List<Producto> delGrupo = lista.stream()
                    .filter(producto -> producto.getCategoria().getId().equals(categoria.getId()))
                    .toList();
            if (!delGrupo.isEmpty()) {
                grupos.put(categoria, delGrupo);
            }
        }
        return grupos;
    }
}
