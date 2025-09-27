import db from '../database/conexion.js'


class ProductoController{
    constructor(){}

    async consultar(req, resp){
        try{
           const pool = await db;
            const result = await pool.request().query('SELECT * FROM Inventario');

            return resp.json({
                msg: 'Conexion exitosa',
                data: result.recordset
            })

        }catch(err){
            console.log(err);
        }
    }

    async insertar(req, res){
        const {producto, precio, fecha, localidad } = req.body;

    if (!producto || !precio || !fecha || !localidad) {
      console.log('Faltan campos');
      return res.status(400).json({ error: 'Faltan campos requeridos' });
    }

    try {
      const pool = await db;

      await pool.request()
        .input('producto', producto)
        .input('precio', precio)
        .input('fecha', fecha)
        .input('localidad', localidad)
        .query(`
          INSERT INTO Inventario (producto, precio, fecha, localidad)
          VALUES (@producto, @precio, @fecha, @localidad)
        `);

      console.log('Producto insertado correctamente');
      console.log('query: ', pool);
      return res.status(201).json({ msg: 'Producto insertado correctamente' });
    } catch (err) {
      console.error('Error al insertar:', err);
      return res.status(500).json({ error: 'Error al insertar en la base de datos' });
    }
  }

  async eliminar(req, res) {
  const { id } = req.params;
    console.log(id);
  if (!id) {
    return res.status(400).json({ error: 'Falta el ID del producto' });
  }

  try {
    const pool = await db;

    const result = await pool.request()
      .input('id', id)
      .query('DELETE FROM Inventario WHERE id = @id');

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ msg: 'Producto no encontrado' });
    }

    return res.status(200).json({ msg: 'Estudiante eliminado correctamente' });
  } catch (err) {
    console.error('Error al eliminar:', err);
    return res.status(500).json({ error: 'Error al eliminar en la base de datos' });
  }
}

    async consultarUno(req, res){
        const {id} = req.params;
        try{
            const pool = await db;
            const result = await pool.request()
            .input('id', id)
            .query('SELECT * FROM Inventario WHERE id = @id');

            return res.json({
                msg: 'Producto encontrado',
                data: result.recordset
            })

        }catch(err){
            console.log('Error al buscarr', err);
        }
    }

}


export default new ProductoController