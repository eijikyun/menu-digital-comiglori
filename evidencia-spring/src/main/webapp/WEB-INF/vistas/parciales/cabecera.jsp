<%-- Cabecera común de todas las páginas. Recibe el parámetro titulo. --%>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><c:out value="${param.titulo}"/> | Menú Digital Comiglori</title>
    <link rel="icon" type="image/png" href="<%= request.getContextPath() %>/assets/ic_comiglori_logo.png">
    <link rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&amp;family=Poppins:wght@400;600;700;800">
    <link rel="stylesheet" href="<%= request.getContextPath() %>/estatico/gestion.css">
    <link rel="stylesheet" href="<%= request.getContextPath() %>/estatico/menu.css">
</head>
<%-- Solo se acepta el fondo oscuro: lo que llegue en la dirección no se escribe en la página --%>
<body class="${param.fondo == 'oscuro' ? 'oscuro' : ''}">
<header class="barra">
    <a class="marca" href="<%= request.getContextPath() %>/productos">
        <img src="<%= request.getContextPath() %>/assets/ic_comiglori_logo.png" alt="" width="44" height="44">
        Inventario
    </a>
</header>
<main>
