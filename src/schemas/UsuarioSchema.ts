import * as Yup from 'yup'

// Solo letras (incluye tildes y ñ), espacios, apóstrofo y guion
const SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/
// Celular Perú: 9 dígitos empezando en 9
const CELULAR = /^9\d{8}$/
// DNI (8 dígitos) o pasaporte (alfanumérico 8-15)
const DNI_PASAPORTE = /^[A-Za-z0-9]{8,15}$/
// Contraseña fuerte: min 8, al menos una minúscula, una mayúscula y un número
const PASSWORD_FUERTE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/

// Reglas tomadas de UsuarioController@store (POST /usuarios)
export const CreateUserSchema = Yup.object().shape({
  nombres: Yup.string()
    .required('El nombre es obligatorio')
    .max(100, 'Máximo 100 caracteres')
    .matches(SOLO_LETRAS, 'El nombre solo puede contener letras'),
  apellidos: Yup.string()
    .required('Los apellidos son obligatorios')
    .max(100, 'Máximo 100 caracteres')
    .matches(SOLO_LETRAS, 'Los apellidos solo pueden contener letras'),
  telefono: Yup.string()
    .required('El celular es obligatorio')
    .matches(CELULAR, 'El celular debe tener 9 dígitos y empezar en 9'),
  edad: Yup.number()
    .transform((value, original) => (original === '' ? null : value))
    .nullable()
    .typeError('La edad debe ser un número')
    .integer('La edad debe ser un número entero')
    .min(18, 'La edad mínima es 18')
    .max(120, 'Edad no válida'),
  email: Yup.string()
    .required('El correo electrónico es obligatorio')
    .email('El correo electrónico no es válido')
    .max(150, 'Máximo 150 caracteres'),
  contrasenia: Yup.string()
    .required('La contraseña es obligatoria')
    .matches(PASSWORD_FUERTE, 'Mínimo 8 caracteres, con mayúscula, minúscula y número'),
  id_role: Yup.number()
    .min(1, 'Selecciona un rol')
    .required('El rol es obligatorio'),
  dni: Yup.string()
    .required('El DNI es obligatorio')
    .matches(DNI_PASAPORTE, 'DNI (8 dígitos) o pasaporte alfanumérico (8-15)'),
})
