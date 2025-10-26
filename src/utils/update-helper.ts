/**
 * Retorna um objecto apenas com os campos válidos para update
 * @param data - Dados enviados no corpo da requisição
 * @param instance - Instância actual do modelo (por exemplo, o user existente)
 * @returns Object - Campos que realmente devem ser actualizados
 */
export function getUpdatedFields<T extends Record<string, any>>(
  data: Partial<T>,
  instance: T
): Partial<T> {
  const updatedFields: Partial<T> = {};

  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      const value = data[key];
      // Ignorar valores indefinidos ou nulos
      if (value !== undefined && value !== null) {
        if (typeof value === "string") {
          // Se for string vazia, mantém o valor anterior
          updatedFields[key] = value.trim() ? value : instance[key];
        } else {
          updatedFields[key] = value;
        }
      }
    }
  }

  return updatedFields;
}
