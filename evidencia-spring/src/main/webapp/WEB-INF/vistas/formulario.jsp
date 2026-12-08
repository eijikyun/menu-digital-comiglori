<%-- Formulario para crear o editar, según las pantallas de nuevo y editar producto del prototipo. --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fn" uri="jakarta.tags.functions" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<c:set var="base" value="<%= request.getContextPath() %>"/>
<c:set var="editando" value="${not empty producto}"/>
<c:set var="titulo" value="${editando ? 'Editar producto' : 'Nuevo producto'}"/>
<jsp:include page="parciales/cabecera.jsp">
    <jsp:param name="titulo" value="${titulo}"/>
    <jsp:param name="fondo" value="oscuro"/>
</jsp:include>

<%-- Las etiquetas form de Spring llenan cada campo y muestran su error; el servidor siempre valida --%>
<c:set var="destino" value="${base}/productos${editando ? '/editar?id='.concat(producto.id) : ''}"/>
<form:form method="post" modelAttribute="form" enctype="multipart/form-data" novalidate="novalidate"
    cssClass="tarjeta formulario dos-columnas" action="${destino}">

    <h1>${titulo}</h1>
    <div class="columnas">
        <div>
            <div class="campo">
                <label for="idCategoria">Categoría</label>
                <form:select path="idCategoria">
                    <form:option value="" label="Elige una categoría"/>
                    <form:options items="${categorias}" itemValue="id" itemLabel="nombre"/>
                </form:select>
                <form:errors path="idCategoria" cssClass="error"/>
            </div>

            <div class="campo">
                <label for="foto">Foto del producto</label>
                <input type="file" id="foto" name="foto" class="archivo" accept="image/jpeg,image/png">
                <div class="foto">
                    <%-- Al tocar el recuadro o el botón se elige un archivo y se ve antes de guardar --%>
                    <label class="foto-cuadro" for="foto">
                        <img id="vista-foto" alt=""
                            src="${base}/${empty producto.imagen ? 'assets/ic_comiglori_logo.png'
                                : fn:escapeXml(fn:replace(producto.imagen, './', ''))}">
                    </label>
                    <div>
                        <label class="boton boton-chico" for="foto">${editando ? 'Cambiar foto' : 'Subir foto'}</label>
                        <small>JPG o PNG, máximo 2 MB</small>
                    </div>
                </div>
                <form:errors path="imagen" cssClass="error"/>
                <c:if test="${repetirFoto}">
                    <span class="error">Vuelve a elegir la foto</span>
                </c:if>
            </div>

            <div class="campo">
                <label for="nombre">Nombre</label>
                <form:input path="nombre" maxlength="100" placeholder="Ingrese nombre"/>
                <form:errors path="nombre" cssClass="error"/>
            </div>

            <div class="campo">
                <label for="descripcion">Descripción</label>
                <form:textarea path="descripcion" rows="3" maxlength="255" placeholder="Descripción corta"/>
                <form:errors path="descripcion" cssClass="error"/>
            </div>
        </div>

        <div>
            <div class="campo">
                <label for="subcategoria">Subcategoría</label>
                <form:input path="subcategoria" maxlength="50"/>
                <form:errors path="subcategoria" cssClass="error"/>
            </div>
            <div class="campo">
                <label for="tipo">Tipo</label>
                <form:select path="tipo" items="${tipos}"/>
                <form:errors path="tipo" cssClass="error"/>
            </div>
            <div class="campo">
                <label for="precio">Precio en pesos</label>
                <form:input path="precio" inputmode="decimal" placeholder="0000-COP"/>
                <form:errors path="precio" cssClass="error"/>
            </div>
            <div class="campo">
                <label for="stock">${editando ? 'Stock' : 'Stock inicial'}</label>
                <form:input path="stock" inputmode="numeric"/>
                <form:errors path="stock" cssClass="error"/>
            </div>
        </div>
    </div>

    <c:if test="${editando}">
        <%-- Este botón envía el formulario de estado, que está fuera porque no se pueden anidar --%>
        <button type="submit" form="form-estado" class="boton boton-claro boton-ancho">
            ${producto.activo ? 'Inhabilitar producto' : 'Habilitar producto'}
        </button>
    </c:if>
    <button type="submit" class="boton boton-ancho">${editando ? 'Guardar cambios' : 'Agregar producto'}</button>
    <a class="cancelar" href="${base}/productos">Cancelar</a>
</form:form>

<c:if test="${editando}">
    <form method="post" action="${base}/productos/estado" id="form-estado">
        <input type="hidden" name="id" value="${producto.id}">
        <input type="hidden" name="activo" value="${not producto.activo}">
    </form>
</c:if>

<script>
    // Muestra en el recuadro la foto elegida antes de enviarla
    document.getElementById('foto').addEventListener('change', (evento) => {
        const archivo = evento.target.files[0];
        if (archivo) {
            document.getElementById('vista-foto').src = URL.createObjectURL(archivo);
        }
    });
</script>
<jsp:include page="parciales/pie.jsp"/>
