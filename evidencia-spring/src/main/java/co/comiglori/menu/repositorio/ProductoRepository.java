package co.comiglori.menu.repositorio;

import co.comiglori.menu.modelo.Producto;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

/** Acceso a la tabla productos. Spring Data crea la implementación y las consultas básicas. */
public interface ProductoRepository extends JpaRepository<Producto, Integer> {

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
