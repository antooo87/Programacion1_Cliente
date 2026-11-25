import { z } from "zod";

export const  esquemaInscripcion = z
    .object({
        nombreEquipo: z.string().trim().min(3,"no se cumple longitud").max(30,"maximo 30 caracteres"),
        capitan: z.string().trim().min(3,"minimo 3 caracteres"),
        email: z.email("email no valido"),
        repetirEmail: z.email("email no valido"),
        telefono: z.string().regex(/^[6-9]\d{8}$/,"telefono no valido"),
        jugadores: z.coerce.number().int("El número de jugadores debe ser entero").min(7, "Mínimo 7 jugadores").max(12, "Máximo 12 jugadores"),
        categoria: z.enum(["senior", "veteranos", "femenino", "mixto"], { error: "Elige una categoría" }),
        comentarios: z.string().max(200,"excede de 200 caracteres").optional(),
        aceptaNormas: z.literal(true, { error: "Debes aceptar las normas del torneo" })
    })
.refine((inscripcion) => inscripcion.email === inscripcion.repetirEmail, {
    error: "los emails no coinciden",
    path: ["repetirEmail"],
});