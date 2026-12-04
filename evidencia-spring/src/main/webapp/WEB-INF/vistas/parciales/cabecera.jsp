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
    <%-- La hoja del proyecto principal busca el fondo en otra dirección, aquí se corrige --%>
    <style>
        body { background-image: url("<%= request.getContextPath() %>/estatico/patron-retro.svg"); }
    </style>
</head>
<body>
<header class="barra">
    <a class="marca" href="<%= request.getContextPath() %>/productos">
        <img src="<%= request.getContextPath() %>/assets/ic_comiglori_logo.png" alt="" width="44" height="44">
        Comiglori
    </a>
</header>
<main>
