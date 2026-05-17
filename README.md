# API REST Segura de Clientes - Semana 9 AIEP

Proyecto desarrollado para la actividad sumativa de la Semana 9 de la asignatura **Taller de Plataformas Web**.

La aplicación implementa una API REST conectada a una base de datos relacional SQLite, permitiendo operaciones CRUD completas sobre la entidad `cliente`.

## Tecnologías utilizadas

- Node.js
- Express.js
- SQLite3
- Helmet
- CORS
- Postman

## Modelo de datos

Entidad: `cliente`

| Campo | Tipo | Restricción |
|---|---|---|
| id_cliente | INTEGER | Clave primaria autoincremental |
| nombre | TEXT | Obligatorio |
| email | TEXT | Obligatorio y único |
| telefono | TEXT | Obligatorio |
| created_at | DATETIME | Fecha automática |

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

El servidor quedará disponible en:

```bash
http://localhost:3000
```

## Endpoints disponibles

### Listar clientes

```http
GET /clientes
```

### Obtener cliente por ID

```http
GET /clientes/1
```

### Crear cliente

```http
POST /clientes
Content-Type: application/json
```

Body:

```json
{
  "nombre": "Christian Bustos",
  "email": "christian@example.com",
  "telefono": "+56912345678"
}
```

### Actualizar cliente

```http
PUT /clientes/1
Content-Type: application/json
```

Body:

```json
{
  "nombre": "Christian Bustos Actualizado",
  "email": "christian.actualizado@example.com",
  "telefono": "+56987654321"
}
```

### Eliminar cliente

```http
DELETE /clientes/1
```

## Seguridad aplicada

- Uso de consultas parametrizadas para prevenir inyección SQL.
- Validación de campos obligatorios.
- Validación de formato de correo electrónico.
- Manejo de correo duplicado con código HTTP `409 Conflict`.
- Uso de Helmet para mejorar cabeceras de seguridad HTTP.
- Respuestas controladas para errores 400, 404, 409 y 500.

## Pruebas con Postman

Se incluye una colección Postman en el archivo:

```txt
postman_collection.json
```

La colección contiene pruebas para:

- Listar clientes.
- Crear cliente.
- Intentar crear cliente con correo duplicado.
- Obtener cliente por ID.
- Actualizar cliente.
- Eliminar cliente.
- Buscar ID inexistente.

## Problema técnico detectado y solución

Durante el desarrollo, uno de los problemas técnicos esperados fue el intento de registrar un cliente con un correo ya existente. Como el campo `email` tiene restricción `UNIQUE`, la base de datos rechaza duplicados.

La solución fue capturar el error generado por SQLite y responder desde la API con el código HTTP `409 Conflict`, entregando un mensaje claro al usuario.

## Autor

Christian Bustos
