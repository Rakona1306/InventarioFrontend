import * as Yup from 'yup'

export const RolSchema = Yup.object().shape({
  nombre: Yup.string().trim().required('El nombre del rol es obligatorio').max(50, 'Máximo 50 caracteres'),
});

// Alias para compatibilidad con imports previos
export const EditarRolSchema = RolSchema;
