import { supabase } from './conexion';

export async function obtenerAnimales() {

    return await supabase
        .from('animales')
        .select('*')
        .order('nombre');

}