// Calcula cuánto tiempo lleva una asignación desde que inició.
export const calcularTiempo = (inicio, horasEstimadas) => {
  if (!inicio) {
    return { texto: '—', excedido: false };
  }
  const minutosTotales = Math.floor((new Date() - new Date(inicio)) / 60000);
  const horas = Math.floor(minutosTotales / 60);
  const minutos = minutosTotales % 60;
  return {
    texto: `${horas} h ${minutos} min`,
    excedido: horasEstimadas > 0 && minutosTotales > Number(horasEstimadas) * 60,
  };
};
