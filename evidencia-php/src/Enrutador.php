<?php

declare(strict_types=1);

/**
 * Enrutador sencillo: relaciona un método HTTP y una ruta con la función que la atiende.
 * Las partes como {id} se capturan y se pasan a la función.
 */
final class Enrutador
{
    /** @var array<int, array{metodo: string, patron: string, accion: callable}> */
    private array $rutas = [];

    /**
     * @param string $prefijo Inicio común de todas las rutas, por ejemplo /api/v1
     */
    public function __construct(private string $prefijo)
    {
    }

    /**
     * Registra una ruta.
     * @param string $metodo GET, POST, PUT, PATCH o DELETE
     * @param string $ruta Ruta con parámetros entre llaves, por ejemplo /productos/{id}
     * @param callable $accion Función o método estático que responde
     */
    public function agregar(string $metodo, string $ruta, callable $accion): void
    {
        $patron = '#^' . preg_replace('#\{[a-z]+\}#', '([^/]+)', $this->prefijo . $ruta) . '$#';
        $this->rutas[] = ['metodo' => $metodo, 'patron' => $patron, 'accion' => $accion];
    }

    /**
     * Busca la ruta que coincide y la ejecuta. Responde 404 o 405 si no la encuentra.
     * @param string $metodo Método de la petición
     * @param string $ruta Ruta pedida, sin la consulta
     */
    public function atender(string $metodo, string $ruta): void
    {
        $ruta = rtrim($ruta, '/') ?: '/';
        $existeConOtroMetodo = false;
        foreach ($this->rutas as $definida) {
            if (!preg_match($definida['patron'], $ruta, $valores)) {
                continue;
            }
            if ($definida['metodo'] !== $metodo) {
                $existeConOtroMetodo = true;
                continue;
            }
            array_shift($valores);
            ($definida['accion'])(...$valores);
            return;
        }
        if ($existeConOtroMetodo) {
            Respuesta::json(405, ['mensaje' => 'Método no permitido en esta ruta']);
        }
        Respuesta::json(404, ['mensaje' => 'La ruta no existe']);
    }
}
