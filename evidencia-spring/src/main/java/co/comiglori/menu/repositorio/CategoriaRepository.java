package co.comiglori.menu.repositorio;

import co.comiglori.menu.modelo.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acceso a la tabla categorias. Spring Data crea la implementación y las consultas básicas. */
public interface CategoriaRepository extends JpaRepository<Categoria, Integer> {
}
