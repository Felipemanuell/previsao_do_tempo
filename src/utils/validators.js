export function validateCityName(name) {
  const trimmed = (name || '').trim();
  if (!trimmed) return { ok: false, error: 'Digite o nome da cidade.' };
  if (trimmed.length < 2) return { ok: false, error: 'Use pelo menos 2 caracteres.' };
  return { ok: true, value: trimmed };
}
