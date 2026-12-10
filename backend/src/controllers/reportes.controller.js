import { ReporteRepository } from '../repositories/ReporteRepository.js';

const reportes = new ReporteRepository();
const FORMATO_FECHA = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Comprueba que el texto sea una fecha AAAA-MM-DD que existe en el calendario.
 * @param {unknown} texto Valor recibido
 * @returns {boolean} true si es una fecha válida
 */
function esFecha(texto) {
    if (typeof texto !== 'string' || !FORMATO_FECHA.test(texto)) return false;
    const fecha = new Date(`${texto}T00:00:00Z`);
    return !Number.isNaN(fecha.getTime()) && fecha.toISOString().startsWith(texto);
}

/**
 * Reporte de ventas entre dos fechas: ingresos, pedidos, unidades y productos más vendidos.
 * Cada producto va con su imagen para pintar la lista.
 * @param {import('express').Request} req Petición con ?desde=AAAA-MM-DD&hasta=AAAA-MM-DD
 * @param {import('express').Response} res Respuesta con el reporte
 * @param {Function} next Función de Express que recibe el error para el manejador común
 */
export async function reporteDeVentas(req, res, next) {
    const { desde, hasta } = req.query;
    if (!esFecha(desde) || !esFecha(hasta)) {
        return res.status(400).json({ mensaje: 'Indica las fechas desde y hasta con el formato AAAA-MM-DD' });
    }
    if (desde > hasta) {
        return res.status(400).json({ mensaje: 'La fecha inicial no puede ser posterior a la final' });
    }
    try {
        const [totales, unidades, masVendidos] = await Promise.all([
            reportes.totales(desde, hasta),
            reportes.unidadesVendidas(desde, hasta),
            reportes.masVendidos(desde, hasta)
        ]);
        res.json({ desde, hasta, ...totales, unidades, masVendidos });
    } catch (error) {
        next(error);
    }
}
