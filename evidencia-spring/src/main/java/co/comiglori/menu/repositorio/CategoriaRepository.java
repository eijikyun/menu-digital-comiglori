package co.comiglori.menu.repositorio;

import co.comiglori.menu.modelo.Categoria;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acceso a la tabla categorias. Spring Data crea la implementación y las consultas básicas. */
public interface CategoriaRepository extends JpaRepository<Categoria, Integer> {

    /** Categorías activas ordenadas por identificador. Spring Data arma la consulta con el nombre del método. */
    List<Categoria> findByActivoTrueOrderById();
}
