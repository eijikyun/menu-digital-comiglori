<%-- Filtros escondidos: cada acción los envía para volver a la misma consulta. --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<input type="hidden" name="q" value="<c:out value='${filtroTexto}'/>">
<input type="hidden" name="categoria" value="${filtroCategoria}">
<input type="hidden" name="estado" value="${filtroEstado}">
<input type="hidden" name="modo" value="${eliminando ? 'eliminar' : ''}">
