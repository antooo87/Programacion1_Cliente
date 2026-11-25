const BASE = "http://localhost:3000"

export async function obtenerInscripciones(){

   const r = await fetch(`${BASE}/inscripciones`);
    if (!r.ok) throw new Error(`HTTP${r.status}`);
    const json = await r.json();
    return json;
}

export async function crearInscripcion(datos){
    const r = await fetch(`${BASE}/inscripciones`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body : JSON.stringify(datos),
    });
    if (!r.ok) throw new Error(`HTTP${r.status}`);
    return r.json();

}