const db = require('./mysql');

const TABLE = 'vehiculo48';

async function crearTablaSiNoExiste() {
  const sql = `CREATE TABLE IF NOT EXISTS ${TABLE} (
    ID_VEHICULO_48 INT PRIMARY KEY AUTO_INCREMENT,
    MARCA_48 VARCHAR(50),
    MODELO_48 VARCHAR(50),
    PRECIO_48 DECIMAL(10,2),
    CANTIDAD_48 INT
  ) ENGINE=INNODB;`;
  await db.query(sql);
}

async function insertarVehiculo(data) {
  const { marca, modelo, precio, cantidad } = data;
  const sql = `INSERT INTO ${TABLE} (MARCA_48, MODELO_48, PRECIO_48, CANTIDAD_48) VALUES (?, ?, ?, ?)`;
  const [result] = await db.query(sql, [marca, modelo, precio, cantidad]);
  return result;
}

async function listarVehiculos() {
  const sql = `SELECT * FROM ${TABLE} ORDER BY ID_VEHICULO_48 DESC`;
  const [rows] = await db.query(sql);
  return rows;
}

async function buscarPorId(id) {
  const sql = `SELECT * FROM ${TABLE} WHERE ID_VEHICULO_48 = ?`;
  const [rows] = await db.query(sql, [id]);
  return rows[0];
}

async function actualizarVehiculo(id, data) {
  const { marca, modelo, precio, cantidad } = data;
  const sql = `UPDATE ${TABLE} SET MARCA_48 = ?, MODELO_48 = ?, PRECIO_48 = ?, CANTIDAD_48 = ? WHERE ID_VEHICULO_48 = ?`;
  const [result] = await db.query(sql, [marca, modelo, precio, cantidad, id]);
  return result;
}

async function eliminarVehiculo(id) {
  const sql = `DELETE FROM ${TABLE} WHERE ID_VEHICULO_48 = ?`;
  const [result] = await db.query(sql, [id]);
  return result;
}

module.exports = {
  crearTablaSiNoExiste,
  insertarVehiculo,
  listarVehiculos,
  buscarPorId,
  actualizarVehiculo,
  eliminarVehiculo
};
