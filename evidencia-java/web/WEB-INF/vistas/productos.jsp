<%-- Lista de productos agrupada por categoría, con los filtros de consulta. Los datos llegan del servlet. --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fn" uri="jakarta.tags.functions" %>
<%@ taglib prefix="fmt" uri="jakarta.tags.fmt" %>
<fmt:setLocale value="es_CO"/>
<c:set var="base" value="<%= request.getContextPath() %>"/>
<jsp:include page="parciales/cabecera.jsp">
    <jsp:param name="titulo" value="Productos"/>
</jsp:include>

<div class="encabezado">
    <h1>Productos</h1>
    <a class="boton" href="${base}/productos/nuevo">Nuevo producto</a>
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
                <option value="${opcion}" ${filtroEstado == opcion ? 'selected' : ''}>${opcion}</option>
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
    En rojo, stock crítico de ${stockCritico} unidades o menos.
</p>

<c:if test="${total == 0}">
    <p class="mensaje vacio">No hay productos con esos filtros.</p>
</c:if>

<%-- Un grupo por categoría; cada acción es un formulario POST --%>
<c:forEach var="grupo" items="${grupos}">
    <section aria-labelledby="categoria-${grupo.key.id}">
        <h2 class="categoria" id="categoria-${grupo.key.id}"><c:out value="${grupo.key.nombre}"/></h2>
        <ul class="productos">
            <c:forEach var="producto" items="${grupo.value}">
                <li class="producto ${producto.activo ? '' : 'inactivo'}">
                    <img src="${base}/${fn:escapeXml(fn:replace(producto.imagen, './', ''))}"
                        alt="<c:out value='${producto.nombre}'/>" width="200" height="130">
                    <div class="producto-datos">
                        <h3><c:out value="${producto.nombre}"/></h3>
                        <c:if test="${not producto.activo}"><p class="estado">Inhabilitado</p></c:if>
                        <p class="precio">$<fmt:formatNumber value="${producto.precio}" pattern="#,##0"/></p>
                        <form method="post" action="${base}/productos/stock"
                            class="stock ${producto.stock <= stockCritico ? 'critico' : ''}">
                            <input type="hidden" name="id" value="${producto.id}">
                            <button type="submit" name="delta" value="-1" class="boton boton-redondo"
                                aria-label="Restar una unidad a <c:out value='${producto.nombre}'/>">-</button>
                            <span>Stock: ${producto.stock}</span>
                            <button type="submit" name="delta" value="1" class="boton boton-redondo"
                                aria-label="Sumar una unidad a <c:out value='${producto.nombre}'/>">+</button>
                        </form>
                        <div class="acciones">
                            <a class="boton boton-claro boton-chico"
                                href="${base}/productos/editar?id=${producto.id}">Editar</a>
                            <form method="post" action="${base}/productos/estado">
                                <input type="hidden" name="id" value="${producto.id}">
                                <input type="hidden" name="activo" value="${producto.activo ? 0 : 1}">
                                <button type="submit" class="boton boton-claro boton-chico">
                                    ${producto.activo ? 'Inhabilitar' : 'Habilitar'}
                                </button>
                            </form>
                            <form method="post" action="${base}/productos/eliminar"
                                onsubmit="return confirm('¿Eliminar este producto? No se puede deshacer.')">
                                <input type="hidden" name="id" value="${producto.id}">
                                <button type="submit" class="boton boton-peligro boton-chico">Eliminar</button>
                            </form>
                        </div>
                    </div>
                </li>
            </c:forEach>
        </ul>
    </section>
</c:forEach>
<jsp:include page="parciales/pie.jsp"/>
