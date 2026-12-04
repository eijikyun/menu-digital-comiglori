package co.comiglori.menu.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/** Abre conexiones JDBC a MySQL. Los datos de acceso llegan por variables de entorno, nunca en el código. */
public final class ConexionBD {

    private static final String CONTROLADOR = "com.mysql.cj.jdbc.Driver";

    static {
        try {
            // En una aplicación web el controlador está en WEB-INF/lib y se debe cargar a mano
            Class.forName(CONTROLADOR);
        } catch (ClassNotFoundException error) {
            throw new IllegalStateException("No se encontró el controlador JDBC de MySQL", error);
        }
    }

    private ConexionBD() {
    }

    /**
     * Abre una conexión nueva. Quien la pide la cierra con try-with-resources.
     *
     * @return conexión a la base de datos
     * @throws SQLException si MySQL no responde o los datos de acceso no sirven
     */
    public static Connection obtenerConexion() throws SQLException {
        String url = "jdbc:mysql://" + leerVariable("DB_HOST", "localhost") + ":" + leerVariable("DB_PORT", "3306")
                + "/" + leerVariable("DB_NAME", "menu_digital_db");
        return DriverManager.getConnection(url, leerVariable("DB_USER", ""), leerVariable("DB_PASS", ""));
    }

    private static String leerVariable(String nombre, String porDefecto) {
        String valor = System.getenv(nombre);
        return valor == null || valor.isEmpty() ? porDefecto : valor;
    }
}
