package co.comiglori.menu.repositorio;

import co.comiglori.menu.modelo.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acceso a la tabla productos. Spring Data crea la implementación y las consultas básicas. */
public interface ProductoRepository extends JpaRepository<Producto, Integer> {
}
