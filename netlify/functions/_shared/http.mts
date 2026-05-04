export function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export function methodNotAllowed() {
  return json({ error: "Metodo nao permitido." }, 405);
}
