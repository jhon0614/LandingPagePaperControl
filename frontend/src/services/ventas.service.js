import { apiFetch } from "./api";

/* =====================================================
   REGISTRAR VENTAS DEL VENDEDOR
===================================================== */
export async function registrarVenta(venta, claveIdempotencia = crypto.randomUUID()) {

    const respuesta = await apiFetch(
        "/api/ventas",
        {
            method: "POST",
            headers: {
                "Idempotency-Key": claveIdempotencia,
            },

            body: JSON.stringify(venta),
        }
    );

    return respuesta.datos.venta;

}

/* =====================================================
   OBTENER VENTAS DEL VENDEDOR
===================================================== */

export async function obtenerVentas() {
  const respuesta = await apiFetch("/api/ventas", {
    method: "GET",
  });

  return respuesta?.datos?.ventas || [];
}

/* =====================================================
   MÉTODOS DE PAGO
===================================================== */

export async function obtenerMetodosPago() {

    const respuesta = await apiFetch(
        "/api/ventas/metodos-pago"
    );

    return respuesta.datos.metodosPago;

}

export async function cambiarEstadoMetodoPago(id, estaActivo) {

    const respuesta = await apiFetch(
        `/api/ventas/metodos-pago/${id}`,
        {
            method: "PATCH",

            body: JSON.stringify({
                estaActivo: Boolean(estaActivo),
            }),
        }
    );

    return respuesta.datos.metodoPago;

}

/* =====================================================
   HISTORIAL COMPLETO (ADMIN / DUEÑO)
===================================================== */

export async function obtenerHistorialVentas(filtros = {}) {
  const params = new URLSearchParams();

  if (filtros.fechaInicio) {
    params.append("fechaInicio", filtros.fechaInicio);
  }

  if (filtros.fechaFin) {
    params.append("fechaFin", filtros.fechaFin);
  }

  if (filtros.vendedorId) {
    params.append("vendedorId", filtros.vendedorId);
  }

  if (filtros.orden) {
    params.append("orden", filtros.orden);
  }

  const query = params.toString();

  const respuesta = await apiFetch(
    `/api/ventas/historial${query ? `?${query}` : ""}`,
    {
      method: "GET",
    }
  );

  return respuesta?.datos?.ventas || [];
}

/* =====================================================
   CREAR VENTA
===================================================== */

export async function crearVenta(datos, claveIdempotencia = crypto.randomUUID()) {
  const respuesta = await apiFetch("/api/ventas", {
    method: "POST",
    headers: {
      "Idempotency-Key": claveIdempotencia,
    },
    body: JSON.stringify(datos),
  });

  return respuesta?.datos;
}

/* =====================================================
   OBTENER COMPROBANTE
===================================================== */

export async function obtenerComprobante(id) {
  const respuesta = await apiFetch(
    `/api/ventas/${id}/comprobante`,
    {
      method: "GET",
    }
  );

  return respuesta?.datos?.comprobante || respuesta?.datos;
}

export async function obtenerComprobanteHtml(id, { descargar = false } = {}) {
  const parametros = new URLSearchParams({ formato: "html" });
  if (descargar) parametros.set("descargar", "true");

  return apiFetch(
    `/api/ventas/${id}/comprobante?${parametros.toString()}`,
    {
      method: "GET",
      respuesta: descargar ? "blob" : "texto",
    },
  );
}

/* =====================================================
   ELIMINAR / ANULAR VENTA
===================================================== */

export async function eliminarVenta(id, motivo) {
  const respuesta = await apiFetch(`/api/ventas/${id}`, {
    method: "DELETE",
    body: motivo ? JSON.stringify({ motivo }) : undefined,
  });

  return respuesta;
}
