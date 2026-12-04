package co.comiglori.menu.dao;

import co.comiglori.menu.modelo.Categoria;
import co.comiglori.menu.modelo.Producto;
import co.comiglori.menu.util.ConexionBD;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

/**
 * Consultas de las tablas productos y categorias. Es la única clase con SQL y siempre usa PreparedStatement,
 * así lo que escribe el usuario viaja como dato y no como parte de la sentencia.
 */
public class ProductoDAO {

    private static final String CONSULTA_PRODUCTO = """
            SELECT p.id_producto, p.nombre_producto, p.descripcion, p.subcategoria, p.tipo, p.precio, p.stock,
                   p.imagen, p.activo, p.id_categoria, c.nombre_categoria
            FROM productos p JOIN categorias c ON c.id_categoria = p.id_categoria
            """;

    /**
     * Consulta productos con filtros opcionales.
     *
     * @param texto       parte del nombre, o vacío para no filtrar
     * @param idCategoria categoría, o null para todas
     * @param estado      activos, inactivos o todos
     * @return productos ordenados por identificador
     * @throws SQLException si falla la consulta
     */
    public List<Producto> listar(String texto, Integer idCategoria, String estado) throws SQLException {
        StringBuilder sql = new StringBuilder(CONSULTA_PRODUCTO).append("WHERE 1 = 1");
        List<Object> parametros = new ArrayList<>();

        if ("activos".equals(estado)) {
            sql.append(" AND p.activo = 1");
        } else if ("inactivos".equals(estado)) {
            sql.append(" AND p.activo = 0");
        }
        if (!texto.isEmpty()) {
            // Los signos % y _ del texto se buscan tal cual, no como comodines
            sql.append(" AND p.nombre_producto LIKE ?");
            parametros.add("%" + texto.replaceAll("([\\\\%_])", "\\\\$1") + "%");
        }
        if (idCategoria != null && idCategoria != 0) {
            sql.append(" AND p.id_categoria = ?");
            parametros.add(idCategoria);
        }
        sql.append(" ORDER BY p.id_producto");

        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(sql.toString())) {
            asignar(sentencia, parametros.toArray());
            try (ResultSet filas = sentencia.executeQuery()) {
                List<Producto> productos = new ArrayList<>();
                while (filas.next()) {
                    productos.add(leerProducto(filas));
                }
                return productos;
            }
        }
    }

    /**
     * Busca un producto por su identificador, esté activo o no.
     *
     * @param id identificador del producto
     * @return el producto, o null si no existe
     * @throws SQLException si falla la consulta
     */
    public Producto buscarPorId(int id) throws SQLException {
        String sql = CONSULTA_PRODUCTO + "WHERE p.id_producto = ?";
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(sql)) {
            sentencia.setInt(1, id);
            try (ResultSet filas = sentencia.executeQuery()) {
                return filas.next() ? leerProducto(filas) : null;
            }
        }
    }

    /**
     * Busca el identificador del producto que tiene un nombre, sin distinguir mayúsculas.
     *
     * @param nombre nombre exacto
     * @return el identificador, o null si nadie usa el nombre
     * @throws SQLException si falla la consulta
     */
    public Integer buscarIdPorNombre(String nombre) throws SQLException {
        String sql = "SELECT id_producto FROM productos WHERE nombre_producto = ?";
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(sql)) {
            sentencia.setString(1, nombre);
            try (ResultSet filas = sentencia.executeQuery()) {
                return filas.next() ? filas.getInt(1) : null;
            }
        }
    }

    /**
     * Lista las categorías activas del menú.
     *
     * @return categorías ordenadas por identificador
     * @throws SQLException si falla la consulta
     */
    public List<Categoria> listarCategorias() throws SQLException {
        String sql = "SELECT id_categoria, nombre_categoria FROM categorias WHERE activo = 1 ORDER BY id_categoria";
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(sql);
                ResultSet filas = sentencia.executeQuery()) {
            List<Categoria> categorias = new ArrayList<>();
            while (filas.next()) {
                categorias.add(new Categoria(filas.getInt("id_categoria"), filas.getString("nombre_categoria")));
            }
            return categorias;
        }
    }

    /**
     * Revisa que una categoría exista y esté activa.
     *
     * @param id identificador de la categoría
     * @return true si se puede usar
     * @throws SQLException si falla la consulta
     */
    public boolean existeCategoria(int id) throws SQLException {
        String sql = "SELECT 1 FROM categorias WHERE id_categoria = ? AND activo = 1";
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(sql)) {
            sentencia.setInt(1, id);
            try (ResultSet filas = sentencia.executeQuery()) {
                return filas.next();
            }
        }
    }

    /**
     * Cuenta las líneas de pedidos donde aparece el producto.
     *
     * @param id identificador del producto
     * @return cantidad de líneas de pedido
     * @throws SQLException si falla la consulta
     */
    public int contarVentas(int id) throws SQLException {
        String sql = "SELECT COUNT(*) FROM detalle_pedidos WHERE id_producto = ?";
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(sql)) {
            sentencia.setInt(1, id);
            try (ResultSet filas = sentencia.executeQuery()) {
                filas.next();
                return filas.getInt(1);
            }
        }
    }

    /**
     * Inserta un producto nuevo, activo desde el inicio.
     *
     * @param producto datos ya validados
     * @return identificador del producto creado
     * @throws SQLException si falla la inserción
     */
    public int insertar(Producto producto) throws SQLException {
        String sql = """
                INSERT INTO productos
                    (nombre_producto, descripcion, subcategoria, tipo, precio, stock, imagen, id_categoria)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """;
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            asignar(sentencia, producto.getNombre(), producto.getDescripcion(), producto.getSubcategoria(),
                    producto.getTipo(), producto.getPrecio(), producto.getStock(), producto.getImagen(),
                    producto.getIdCategoria());
            sentencia.executeUpdate();
            try (ResultSet claves = sentencia.getGeneratedKeys()) {
                claves.next();
                return claves.getInt(1);
            }
        }
    }

    /**
     * Reemplaza los datos de un producto.
     *
     * @param producto datos ya validados, con su identificador
     * @throws SQLException si falla la actualización
     */
    public void actualizar(Producto producto) throws SQLException {
        String sql = """
                UPDATE productos
                SET nombre_producto = ?, descripcion = ?, subcategoria = ?, tipo = ?, precio = ?, stock = ?,
                    imagen = ?, id_categoria = ?
                WHERE id_producto = ?
                """;
        ejecutar(sql, producto.getNombre(), producto.getDescripcion(), producto.getSubcategoria(),
                producto.getTipo(), producto.getPrecio(), producto.getStock(), producto.getImagen(),
                producto.getIdCategoria(), producto.getId());
    }

    /**
     * Suma o resta existencias en una sola sentencia, así dos cambios seguidos no se pisan.
     *
     * @param id    identificador del producto
     * @param delta unidades a sumar o, si es negativo, a restar
     * @return false si el stock habría quedado por debajo de cero
     * @throws SQLException si falla la actualización
     */
    public boolean ajustarStock(int id, int delta) throws SQLException {
        String sql = "UPDATE productos SET stock = stock + ? WHERE id_producto = ? AND stock + ? >= 0";
        return ejecutar(sql, delta, id, delta) == 1;
    }

    /**
     * Fija las existencias en un valor exacto.
     *
     * @param id    identificador del producto
     * @param stock nuevo valor, cero o mayor
     * @throws SQLException si falla la actualización
     */
    public void fijarStock(int id, int stock) throws SQLException {
        ejecutar("UPDATE productos SET stock = ? WHERE id_producto = ?", stock, id);
    }

    /**
     * Habilita o inhabilita un producto sin borrarlo.
     *
     * @param id     identificador del producto
     * @param activo true para mostrarlo en el menú
     * @throws SQLException si falla la actualización
     */
    public void cambiarEstado(int id, boolean activo) throws SQLException {
        ejecutar("UPDATE productos SET activo = ? WHERE id_producto = ?", activo, id);
    }

    /**
     * Borra un producto de la tabla. Solo se usa si nunca se vendió.
     *
     * @param id identificador del producto
     * @throws SQLException si falla el borrado
     */
    public void eliminar(int id) throws SQLException {
        ejecutar("DELETE FROM productos WHERE id_producto = ?", id);
    }

    /** Ejecuta una sentencia que cambia datos y devuelve cuántas filas afectó. */
    private int ejecutar(String sql, Object... parametros) throws SQLException {
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(sql)) {
            asignar(sentencia, parametros);
            return sentencia.executeUpdate();
        }
    }

    private void asignar(PreparedStatement sentencia, Object... parametros) throws SQLException {
        for (int posicion = 0; posicion < parametros.length; posicion++) {
            // En JDBC los parámetros se numeran desde 1
            sentencia.setObject(posicion + 1, parametros[posicion]);
        }
    }

    private Producto leerProducto(ResultSet fila) throws SQLException {
        Producto producto = new Producto();
        producto.setId(fila.getInt("id_producto"));
        producto.setNombre(fila.getString("nombre_producto"));
        producto.setDescripcion(fila.getString("descripcion"));
        producto.setSubcategoria(fila.getString("subcategoria"));
        producto.setTipo(fila.getString("tipo"));
        producto.setPrecio(fila.getInt("precio"));
        producto.setStock(fila.getInt("stock"));
        producto.setImagen(fila.getString("imagen"));
        producto.setActivo(fila.getBoolean("activo"));
        producto.setIdCategoria(fila.getInt("id_categoria"));
        producto.setCategoria(fila.getString("nombre_categoria"));
        return producto;
    }
}
