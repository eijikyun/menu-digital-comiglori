package co.comiglori.menu.repositorio;

import co.comiglori.menu.modelo.Producto;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

/** Acceso a la tabla productos. Spring Data crea la implementación y las consultas básicas. */
public interface ProductoRepository extends JpaRepository<Producto, Integer> {

    /**
     * Suma o resta existencias en una sola sentencia, así dos cambios seguidos no se pisan.
     *
     * @return 1 si se aplicó, 0 si el stock habría quedado fuera de los límites
     */
    @Transactional
    @Modifying
    @Query("""
            UPDATE Producto p SET p.stock = p.stock + :delta
            WHERE p.id = :id AND p.stock + :delta BETWEEN 0 AND :maximo
            """)
    int sumarStock(@Param("id") Integer id, @Param("delta") int delta, @Param("maximo") int maximo);

    /** Habilita o inhabilita un producto sin borrarlo. */
    @Transactional
    @Modifying
    @Query("UPDATE Producto p SET p.activo = :activo WHERE p.id = :id")
    void cambiarEstado(@Param("id") Integer id, @Param("activo") boolean activo);

    /** Líneas de pedido donde aparece el producto. Consulta SQL porque los pedidos no son de este módulo. */
    @Query(value = "SELECT COUNT(*) FROM detalle_pedidos WHERE id_producto = :id", nativeQuery = true)
    long contarVentas(@Param("id") Integer id);

    /** Producto con su categoría cargada. */
    @Query("SELECT p FROM Producto p JOIN FETCH p.categoria WHERE p.id = :id")
    Optional<Producto> buscarConCategoria(@Param("id") Integer id);

    /** Producto que ya usa un nombre. MySQL compara sin distinguir mayúsculas. */
    Optional<Producto> findByNombre(String nombre);

    /**
     * Consulta productos con filtros opcionales. Los valores viajan como parámetros, no como parte de la consulta.
     *
     * @param texto       parte del nombre, o vacío para no filtrar; los comodines llegan escapados con !
     * @param idCategoria categoría, o null para todas
     * @param activo      true activos, false inactivos, o null para todos
     * @return productos con su categoría, ordenados por identificador
     */
    @Query("""
            SELECT p FROM Producto p JOIN FETCH p.categoria c
            WHERE p.nombre LIKE CONCAT('%', :texto, '%') ESCAPE '!'
                AND (:idCategoria IS NULL OR c.id = :idCategoria)
                AND (:activo IS NULL OR p.activo = :activo)
            ORDER BY p.id
            """)
    List<Producto> buscar(@Param("texto") String texto, @Param("idCategoria") Integer idCategoria,
            @Param("activo") Boolean activo);
}
