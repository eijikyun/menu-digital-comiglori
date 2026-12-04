<%-- Formulario para crear o editar un producto. Si el atributo producto está vacío se está creando. --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fn" uri="jakarta.tags.functions" %>
<c:set var="base" value="<%= request.getContextPath() %>"/>
<c:set var="editando" value="${not empty producto}"/>
<c:set var="titulo" value="${editando ? 'Editar producto' : 'Nuevo producto'}"/>
<jsp:include page="parciales/cabecera.jsp">
    <jsp:param name="titulo" value="${titulo}"/>
</jsp:include>

<%-- novalidate deja que el servidor muestre sus propios mensajes; el servidor siempre valida --%>
<form method="post" novalidate class="tarjeta formulario" action="${base}/productos${editando ? '/editar' : ''}">
    <c:if test="${editando}">
        <input type="hidden" name="id" value="${producto.id}">
    </c:if>

    <h1>${titulo}</h1>

    <div class="campo">
        <label for="nombre">Nombre</label>
        <input type="text" id="nombre" name="nombre" maxlength="100" value="<c:out value='${valores.nombre}'/>"
            ${empty errores.nombre ? '' : 'aria-invalid="true" aria-describedby="error-nombre"'}>
        <span class="error" id="error-nombre"><c:out value="${errores.nombre}"/></span>
    </div>

    <div class="campo">
        <label for="descripcion">Descripción</label>
        <textarea id="descripcion" name="descripcion" rows="3"
            maxlength="255"><c:out value="${valores.descripcion}"/></textarea>
        <span class="error"><c:out value="${errores.descripcion}"/></span>
    </div>

    <div class="fila">
        <div class="campo">
            <label for="idCategoria">Categoría</label>
            <select id="idCategoria" name="idCategoria">
                <option value="">Elige una categoría</option>
                <c:forEach var="categoria" items="${categorias}">
                    <%-- Se compara como texto porque lo escrito puede no ser un número --%>
                    <c:set var="idTexto">${categoria.id}</c:set>
                    <option value="${categoria.id}" ${valores.idCategoria eq idTexto ? 'selected' : ''}>
                        <c:out value="${categoria.nombre}"/>
                    </option>
                </c:forEach>
            </select>
            <span class="error"><c:out value="${errores.idCategoria}"/></span>
        </div>
        <div class="campo">
            <label for="subcategoria">Subcategoría</label>
            <input type="text" id="subcategoria" name="subcategoria" maxlength="50"
                value="<c:out value='${valores.subcategoria}'/>">
            <span class="error"><c:out value="${errores.subcategoria}"/></span>
        </div>
        <div class="campo">
            <label for="tipo">Tipo</label>
            <select id="tipo" name="tipo">
                <c:forEach var="tipo" items="${tipos}">
                    <option value="${tipo}" ${valores.tipo == tipo ? 'selected' : ''}>${tipo}</option>
                </c:forEach>
            </select>
            <span class="error"><c:out value="${errores.tipo}"/></span>
        </div>
    </div>

    <div class="fila">
        <div class="campo">
            <label for="precio">Precio en pesos</label>
            <input type="text" inputmode="numeric" id="precio" name="precio"
                value="<c:out value='${valores.precio}'/>">
            <span class="error"><c:out value="${errores.precio}"/></span>
        </div>
        <div class="campo">
            <label for="stock">${editando ? 'Stock' : 'Stock inicial'}</label>
            <input type="text" inputmode="numeric" id="stock" name="stock"
                value="<c:out value='${valores.stock}'/>">
            <span class="error"><c:out value="${errores.stock}"/></span>
        </div>
    </div>

    <fieldset class="campo">
        <legend>Imagen</legend>
        <div class="imagenes">
            <c:forEach var="ruta" items="${imagenes}">
                <c:set var="archivo" value="${fn:replace(ruta, './assets/productos/', '')}"/>
                <label class="imagen-opcion">
                    <input type="radio" name="imagen" value="${fn:escapeXml(ruta)}"
                        ${valores.imagen == ruta ? 'checked' : ''}>
                    <img src="${base}/${fn:escapeXml(fn:replace(ruta, './', ''))}" alt="" width="64" height="64">
                    <span><c:out value="${fn:substringBefore(archivo, '.')}"/></span>
                </label>
            </c:forEach>
        </div>
        <span class="error"><c:out value="${errores.imagen}"/></span>
    </fieldset>

    <div class="acciones">
        <button type="submit" class="boton">${editando ? 'Guardar cambios' : 'Crear producto'}</button>
        <a class="boton boton-claro" href="${base}/productos">Cancelar</a>
    </div>
</form>
<jsp:include page="parciales/pie.jsp"/>
