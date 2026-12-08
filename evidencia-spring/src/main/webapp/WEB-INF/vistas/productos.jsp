<%-- Lista de productos agrupada por categoría, con los filtros de consulta. Los datos llegan del controlador. --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fn" uri="jakarta.tags.functions" %>
<%@ taglib prefix="fmt" uri="jakarta.tags.fmt" %>
<c:set var="base" value="<%= request.getContextPath() %>"/>
<jsp:include page="parciales/cabecera.jsp">
    <jsp:param name="titulo" value="Productos"/>
</jsp:include>

<div class="encabezado">
    <h1>Productos</h1>
    <div class="botones-inventario">
        <%-- El botón menos activa o quita el modo eliminar --%>
        <c:url var="cambiarModo" value="/productos">
            <c:if test="${not eliminando}"><c:param name="modo" value="eliminar"/></c:if>
        </c:url>
        <a class="boton boton-cuadro boton-peligro ${eliminando ? 'activado' : ''}" href="${cambiarModo}"
            aria-label="${eliminando ? 'Salir del modo eliminar' : 'Eliminar productos'}"
            title="${eliminando ? 'Salir del modo eliminar' : 'Eliminar productos'}">-</a>
        <a class="boton boton-cuadro" href="${base}/productos/nuevo"
            aria-label="Nuevo producto" title="Nuevo producto">+</a>
    </div>
</div>

<c:if test="${not empty aviso}">
    <p class="mensaje mensaje-ok" role="status"><c:out value="${aviso}"/></p>
</c:if>
<c:if test="${not empty error}">
    <p class="mensaje mensaje-error" role="alert"><c:out value="${error}"/></p>
</c:if>

<%-- Consulta con GET: los filtros viajan en la dirección y la búsqueda se puede guardar --%>
<form method="get" action="${base}/productos" class="tarjeta filtros" role="search">
    <div class="campo">
        <label for="q">Nombre</label>
        <input type="search" id="q" name="q" value="<c:out value='${filtroTexto}'/>" maxlength="100">
    </div>
    <div class="campo">
        <label for="categoria">Categoría</label>
        <select id="categoria" name="categoria">
            <option value="">Todas</option>
            <c:forEach var="categoria" items="${categorias}">
                <option value="${categoria.id}" ${filtroCategoria == categoria.id ? 'selected' : ''}>
                    <c:out value="${categoria.nombre}"/>
                </option>
            </c:forEach>
        </select>
    </div>
    <div class="campo">
        <label for="estado">Estado</label>
        <select id="estado" name="estado">
            <c:forTokens var="opcion" items="todos,activos,inactivos" delims=",">
                <option value="${opcion}" ${filtroEstado == opcion ? 'selected' : ''}>
                    ${opcion == 'todos' ? 'Todos' : opcion == 'activos' ? 'Activos' : 'Inactivos'}
                </option>
            </c:forTokens>
        </select>
    </div>
    <button type="submit" class="boton">Filtrar</button>
    <a class="boton boton-claro" href="${base}/productos">Limpiar</a>
</form>

<p class="resumen">
    <c:choose>
        <c:when test="${total == 1}">1 producto encontrado.</c:when>
        <c:otherwise>${total} productos encontrados.</c:otherwise>
    </c:choose>
    Toca un producto para editarlo y usa - y + para el stock.
    En rojo, stock crítico de ${stockCritico} unidades o menos.
</p>

<c:if test="${total == 0}">
    <p class="mensaje vacio">No hay productos con esos filtros.</p>
</c:if>

<%-- Un grupo por categoría --%>
<c:forEach var="grupo" items="${grupos}">
    <section aria-labelledby="categoria-${grupo.key.id}">
        <h2 class="categoria" id="categoria-${grupo.key.id}"><c:out value="${grupo.key.nombre}"/></h2>
        <ul class="productos">
            <c:forEach var="producto" items="${grupo.value}">
                <li class="producto ${producto.activo ? '' : 'inactivo'}" id="producto-${producto.id}">
                    <c:set var="editar" value="${base}/productos/editar?id=${producto.id}"/>
                    <div class="producto-foto">
                        <a href="${editar}" tabindex="-1" aria-hidden="true">
                            <img src="${base}/${fn:escapeXml(fn:replace(producto.imagen, './', ''))}"
                                alt="" width="200" height="130">
                        </a>
                        <c:if test="${not producto.activo}">
                            <span class="etiqueta-inactivo">Inhabilitado</span>
                        </c:if>
                        <form method="post" action="${base}/productos/stock"
                            class="etiqueta-stock ${producto.stock <= stockCritico ? 'critico' : ''}">
                            <input type="hidden" name="id" value="${producto.id}">
                            <jsp:include page="parciales/filtros.jsp"/>
                            <button type="submit" name="delta" value="-1" class="boton boton-redondo"
                                aria-label="Restar una unidad a <c:out value='${producto.nombre}'/>">-</button>
                            <span>Stock: ${producto.stock}</span>
                            <button type="submit" name="delta" value="1" class="boton boton-redondo"
                                aria-label="Sumar una unidad a <c:out value='${producto.nombre}'/>">+</button>
                        </form>
                    </div>
                    <a class="producto-datos" href="${editar}">
                        <h3><c:out value="${producto.nombre}"/></h3>
                        <span class="precio">
                            <fmt:formatNumber value="${producto.precio}" pattern="#,##0.##"/>-COP
                        </span>
                    </a>
                    <c:if test="${eliminando}">
                        <form method="post" action="${base}/productos/eliminar" class="eliminar"
                            onsubmit="return confirm('¿Eliminar este producto? No se puede deshacer.')">
                            <input type="hidden" name="id" value="${producto.id}">
                            <jsp:include page="parciales/filtros.jsp"/>
                            <button type="submit" class="boton boton-peligro boton-chico">Eliminar</button>
                        </form>
                    </c:if>
                </li>
            </c:forEach>
        </ul>
    </section>
</c:forEach>
<script>
    // Al tocar - o + se guarda dónde estaba la tarjeta en la pantalla; al recargar, se deja en el mismo sitio.
    document.querySelectorAll('.etiqueta-stock').forEach(function (formulario) {
        formulario.addEventListener('submit', function () {
            var tarjeta = formulario.closest('li');
            sessionStorage.setItem('tarjeta', tarjeta.id + '|' + tarjeta.getBoundingClientRect().top);
        });
    });
    var guardada = sessionStorage.getItem('tarjeta');
    sessionStorage.removeItem('tarjeta');
    if (guardada) {
        var partes = guardada.split('|');
        var tarjeta = document.getElementById(partes[0]);
        if (tarjeta) {
            window.scrollBy(0, tarjeta.getBoundingClientRect().top - Number(partes[1]));
        }
    }
</script>
<jsp:include page="parciales/pie.jsp"/>
