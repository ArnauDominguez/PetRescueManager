import { supabase } from './conexion';

export async function iniciarSesion(correo, contrasena) {

    return await supabase.auth.signInWithPassword({
        email: correo,
        password: contrasena
    });

}

export async function cerrarSesion() {

    return await supabase.auth.signOut();

}

export async function obtenerSesion() {

    return await supabase.auth.getSession();

}