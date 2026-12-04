package co.comiglori.menu.controlador;

import co.comiglori.menu.modelo.Producto;
import co.comiglori.menu.servicio.FotoService;
import co.comiglori.menu.servicio.ProductoService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.beans.propertyeditors.StringTrimmerEditor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.InitBinder;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

/** Crear y editar productos: GET muestra el formulario y POST valida y guarda. */
@Controller
public class FormularioController {

    private final ProductoService servicio;
    private final FotoService fotos;

    public FormularioController(ProductoService servicio, FotoService fotos) {
        this.servicio = servicio;
        this.fotos = fotos;
    }

    @InitBinder("form")
    void prepararFormulario(WebDataBinder binder) {
        // Solo se reciben estos campos y se les quitan los espacios sobrantes. La ruta de la foto no se recibe
        binder.setAllowedFields("nombre", "descripcion", "subcategoria", "tipo", "precio", "stock",
                "idCategoria");
        binder.registerCustomEditor(String.class, new StringTrimmerEditor(false));
    }

    @GetMapping("/productos/nuevo")
    public String nuevo(Model modelo) {
        ProductoForm form = new ProductoForm();
        form.setStock(0);
        modelo.addAttribute("form", form);
        return mostrar(modelo, null);
    }

    @PostMapping("/productos")
    public String crear(@Valid @ModelAttribute("form") ProductoForm form, BindingResult errores,
            @RequestParam(name = "foto", required = false) MultipartFile foto, Model modelo) throws IOException {
        return guardar(new Producto(), form, errores, foto, modelo, "creado");
    }

    @GetMapping("/productos/editar")
    public String editar(@RequestParam(name = "id", defaultValue = "") String id, Model modelo,
            HttpServletResponse respuesta) {
        Producto producto = servicio.buscar(id);
        if (producto == null) {
            return noEncontrado(modelo, respuesta);
        }
        ProductoForm form = new ProductoForm();
        form.setNombre(producto.getNombre());
        form.setDescripcion(producto.getDescripcion());
        form.setSubcategoria(producto.getSubcategoria());
        form.setTipo(producto.getTipo());
        form.setPrecio(producto.getPrecio().intValue());
        form.setStock(producto.getStock());
        form.setIdCategoria(producto.getCategoria().getId());
        modelo.addAttribute("form", form);
        return mostrar(modelo, producto);
    }

    @PostMapping("/productos/editar")
    public String actualizar(@RequestParam(name = "id", defaultValue = "") String id,
            @Valid @ModelAttribute("form") ProductoForm form, BindingResult errores,
            @RequestParam(name = "foto", required = false) MultipartFile foto, Model modelo,
            HttpServletResponse respuesta) throws IOException {
        Producto producto = servicio.buscar(id);
        if (producto == null) {
            return noEncontrado(modelo, respuesta);
        }
        return guardar(producto, form, errores, foto, modelo, "actualizado");
    }

    /** Aplica las reglas que no son de un solo campo y, si todo está bien, guarda el producto. */
    private String guardar(Producto producto, ProductoForm form, BindingResult errores, MultipartFile foto,
            Model modelo, String aviso) throws IOException {
        if (!errores.hasFieldErrors("idCategoria") && servicio.buscarCategoria(form.getIdCategoria()) == null) {
            errores.rejectValue("idCategoria", "categoria", "La categoría no existe");
        }
        if (!errores.hasFieldErrors("nombre") && servicio.nombreRepetido(form.getNombre(), producto.getId())) {
            errores.rejectValue("nombre", "repetido", "Ya existe un producto con ese nombre");
        }
        boolean haySubida = foto != null && !foto.isEmpty();
        String errorFoto = null;
        if (haySubida) {
            errorFoto = fotos.revisar(foto);
        } else if (producto.getImagen() == null) {
            errorFoto = "Sube una foto del producto";
        }
        if (errorFoto != null) {
            errores.rejectValue("imagen", "foto", errorFoto);
        }
        if (errores.hasErrors()) {
            // El navegador no conserva el archivo elegido, por eso se avisa
            modelo.addAttribute("repetirFoto", haySubida && errorFoto == null);
            return mostrar(modelo, producto.getId() == null ? null : producto);
        }

        producto.setNombre(form.getNombre());
        producto.setDescripcion(vacioComoNulo(form.getDescripcion()));
        producto.setSubcategoria(vacioComoNulo(form.getSubcategoria()));
        producto.setTipo(form.getTipo());
        producto.setPrecio(BigDecimal.valueOf(form.getPrecio()));
        producto.setStock(form.getStock() == null ? 0 : form.getStock());
        producto.setCategoria(servicio.buscarCategoria(form.getIdCategoria()));
        // La foto se guarda al final, así un formulario con errores no deja archivos sueltos
        String fotoAnterior = producto.getImagen();
        if (haySubida) {
            producto.setImagen(fotos.guardar(foto));
        }
        servicio.guardar(producto);
        // La foto reemplazada se borra solo después de guardar el cambio en la base
        if (haySubida && fotoAnterior != null) {
            fotos.borrar(fotoAnterior);
        }
        return "redirect:/productos?aviso=" + aviso;
    }

    /** Carga las listas del formulario. Si producto es null se está creando. */
    private String mostrar(Model modelo, Producto producto) {
        modelo.addAttribute("producto", producto);
        modelo.addAttribute("categorias", servicio.listarCategorias());
        modelo.addAttribute("tipos", List.of("Arepa", "Bebida", "Simple"));
        return "formulario";
    }

    private String noEncontrado(Model modelo, HttpServletResponse respuesta) {
        respuesta.setStatus(HttpServletResponse.SC_NOT_FOUND);
        modelo.addAttribute("tituloError", "No encontrado");
        modelo.addAttribute("mensajeError", "El producto no existe");
        return "fallo";
    }

    private String vacioComoNulo(String texto) {
        return texto == null || texto.isEmpty() ? null : texto;
    }
}
