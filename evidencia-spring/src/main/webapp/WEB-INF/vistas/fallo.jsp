<%-- Página de error: producto que no existe o fallo del servidor. --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<jsp:include page="parciales/cabecera.jsp">
    <jsp:param name="titulo" value="${tituloError}"/>
</jsp:include>
<section class="tarjeta tarjeta-angosta">
    <h1><c:out value="${tituloError}"/></h1>
    <p><c:out value="${mensajeError}"/></p>
    <a class="boton" href="<%= request.getContextPath() %>/productos">Volver a los productos</a>
</section>
<jsp:include page="parciales/pie.jsp"/>
