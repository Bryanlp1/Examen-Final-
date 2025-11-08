const Vehiculo = require('../model/vehiculo48');

// Garantizar que la tabla exista al arrancar
Vehiculo.crearTablaSiNoExiste().catch(err => console.error('Error creando tabla:', err));

async function mostrarIndex(req, res) {
  try {
    const lista = await Vehiculo.listarVehiculos();
    res.render('index48', { vehiculos: lista });
  } catch (err) {
    res.status(500).send('Error al listar vehículos');
  }
}

async function mostrarFormulario(req, res) {
  // Formulario para crear nuevo o editar (si se pasa id)
  const id = req.query.id;
  let vehiculo = null;
  if (id) {
    vehiculo = await Vehiculo.buscarPorId(id);
  }
  res.render('vehiculo48', { vehiculo });
}

async function guardarVehiculo(req, res) {
  try {
    await Vehiculo.insertarVehiculo(req.body);
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Error al guardar vehículo');
  }
}

async function modificarVehiculo(req, res) {
  const id = req.params.id;
  try {
    await Vehiculo.actualizarVehiculo(id, req.body);
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Error al modificar vehículo');
  }
}

async function eliminarVehiculo(req, res) {
  const id = req.params.id;
  try {
    await Vehiculo.eliminarVehiculo(id);
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Error al eliminar vehículo');
  }
}

async function mostrarTodos(req, res) {
  try {
    const lista = await Vehiculo.listarVehiculos();
    res.render('show48', { vehiculos: lista });
  } catch (err) {
    res.status(500).send('Error al mostrar vehículos');
  }
}

module.exports = {
  mostrarIndex,
  mostrarFormulario,
  guardarVehiculo,
  modificarVehiculo,
  eliminarVehiculo,
  mostrarTodos
};
