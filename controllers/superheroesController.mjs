import { 
    obtenerSuperHeroePorId, 
    obtenerTodosLosSuperHeroes, 
    buscarSuperHeroesPorAtributo, 
    obtenerSuperHeroesMayoresDe30,
    crearSuperHeroe,
    actualizarSuperHeroe,
    borrarSuperHeroe
} from '../services/superheroesService.mjs';
import { renderizarSuperheroe, renderizarListaSuperheroes } from '../views/responseView.mjs';

export async function obtenerSuperHeroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const superheroe = await obtenerSuperHeroePorId(id);
        if (!superheroe) return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        res.status(200).json(renderizarSuperheroe(superheroe));
    } catch (error) { res.status(500).send({ mensaje: 'Error al obtener el superhéroe', error: error.message }); }
}

export async function obtenerTodosLosSuperHeroesController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperHeroes();
        res.status(200).json(renderizarListaSuperheroes(superheroes));
    } catch (error) { res.status(500).send({ mensaje: 'Error al obtener los superhéroes', error: error.message }); }
}

export async function buscarSuperHeroesPorAtributoController(req, res) {
    try {
        const { atributo, valor } = req.params;
        const superheroes = await buscarSuperHeroesPorAtributo(atributo, valor);
        if (superheroes.length === 0) return res.status(404).send({ mensaje: 'No se encontraron superhéroes con el atributo y valor especificados' });
        res.status(200).json(renderizarListaSuperheroes(superheroes));
    } catch (error) { res.status(500).send({ mensaje: 'Error al buscar superhéroes', error: error.message }); }
}

export async function obtenerSuperHeroesMayoresDe30Controller(req, res) {
    try {
        const superheroes = await obtenerSuperHeroesMayoresDe30();
        if (superheroes.length === 0) return res.status(404).send({ mensaje: 'No se encontraron superhéroes mayores de 30 años' });
        res.status(200).json(renderizarListaSuperheroes(superheroes));
    } catch (error) { res.status(500).send({ mensaje: 'Error al obtener superhéroes mayores de 30 años', error: error.message }); }
}

export async function crearSuperHeroeController(req, res) {
    try {
        const nuevoSuper = await crearSuperHeroe(req.body);
        res.status(201).json(renderizarSuperheroe(nuevoSuper));
    } catch (error) { res.status(500).send({ mensaje: 'Error al crear superhéroe', error: error.message }); }
}

export async function actualizarSuperHeroeController(req, res) {
    try {
        const { id } = req.params;
        const actualizado = await actualizarSuperHeroe(id, req.body);
        if (!actualizado) return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        res.status(200).json(renderizarSuperheroe(actualizado));
    } catch (error) { res.status(500).send({ mensaje: 'Error al actualizar superhéroe', error: error.message }); }
}

export async function borrarSuperHeroeController(req, res) {
    try {
        const { id } = req.params;
        const eliminado = await borrarSuperHeroe(id);
        if (!eliminado) return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        res.status(200).json(renderizarSuperheroe(eliminado));
    } catch (error) { res.status(500).send({ mensaje: 'Error al borrar superhéroe', error: error.message }); }
}
