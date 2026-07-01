const express = require('express');
const router = express.Router();

let peliculas = [
    {
        id: 1,
        titulo: 'Interstellar',
        anio: 2014,
        duracion: '1:30:00',
        genero: 'Ciencia ficción',
        estrellas: 5,
        descripcion: 'Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.',
        imagen: 'descarga.jpg',
        etiquetas: ['espacio', 'drama']
    },
    {
        id: 2,
        titulo: 'Coco',
        anio: 2017,
        duracion: '1:20:00',
        genero: 'Animación',
        estrellas: 5,
        descripcion: 'Un niño mexicano viaja a la Tierra de los Muertos para descubrir la verdad sobre su familia y la música.',
        imagen: 'coco.jpg',
        etiquetas: ['familiar', 'musical']
    },
    {
        id: 3,
        titulo: 'Mad Max: Fury Road',
        anio: 2015,
        duracion: '1:50:00',
        genero: 'Acción',
        estrellas: 4,
        descripcion: 'En un desierto post-apocalíptico, Furiosa y Max luchan por escapar de un tirano y sus seguidores.',
        imagen: 'Mad Max Fury Road.jpg',
        etiquetas: ['accion', 'distopia']
    },
    {
        id: 4,
        titulo: 'Your Name',
        anio: 2016,
        duracion: '1:30:00',
        genero: 'Anime',
        estrellas: 5,
        descripcion: 'Dos adolescentes descubren que están intercambiando cuerpos misteriosamente y deben encontrarse.',
        imagen: 'Your Name.jpg',
        etiquetas: ['romance', 'fantasia']
    },
    {
        id: 5,
        titulo: 'Gabino barrera',
        anio: 1875,
        duracion: '1:45:10',
        genero: 'Mexicana',
        estrellas: 10,
        descripcion: 'Gabino barrera es un hombre rebolucionario',
        imagen: 'gabino.jpg',
        etiquetas: ['disparos', 'musica ranchera']
    },
    {
        id: 6,
        titulo: 'Entre las monjas anda el diablo',
        anio: 1973,
        duracion: '1:43:10',
        genero: 'Mexicana',
        estrellas: 10,
        descripcion: 'Se trata de peleas de gallo de un gallero que le dicen el diablo que anda entre las monjas',
        imagen: 'Entre monjas.jpg',
        etiquetas: ['romance', 'peleas de gallos']
    },
];

// GET /peliculas
router.get('/', (req, res) => {
    res.json(peliculas);
});

// GET /peliculas/:id
router.get('/:id', (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
    res.json(pelicula);
});

// POST /peliculas
router.post('/', (req, res) => {
    const { titulo, anio, duracion, genero, estrellas, descripcion, imagen, etiquetas } = req.body;
    const nuevoId = peliculas.length > 0
        ? peliculas[peliculas.length - 1].id + 1
        : 1;
    const nuevaPelicula = {
        id: nuevoId,
        titulo,
        anio,
        duracion,
        genero,
        estrellas: estrellas || 0,
        descripcion: descripcion || '',
        imagen: imagen || '',
        etiquetas: etiquetas || [],
    };
    peliculas.push(nuevaPelicula);
    res.status(201).json(nuevaPelicula);
});

// PUT /peliculas/:id
router.put('/:id', (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
    const { titulo, anio, duracion, genero, estrellas, descripcion, imagen, etiquetas } = req.body;
    if (titulo !== undefined) pelicula.titulo = titulo;
    if (anio !== undefined) pelicula.anio = anio;
    if (duracion !== undefined) pelicula.duracion = duracion;
    if (genero !== undefined) pelicula.genero = genero;
    if (estrellas !== undefined) pelicula.estrellas = estrellas;
    if (descripcion !== undefined) pelicula.descripcion = descripcion;
    if (imagen !== undefined) pelicula.imagen = imagen;
    if (etiquetas !== undefined) pelicula.etiquetas = etiquetas;
    res.json(pelicula);
});

// DELETE /peliculas/:id
router.delete('/:id', (req, res) => {
    const index = peliculas.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Película no encontrada' });
    const eliminada = peliculas.splice(index, 1)[0];
    res.json({ mensaje: 'Película eliminada', pelicula: eliminada });
});

module.exports = router;