import sql from 'mssql';

const config = {
  user: 'sa', 
  password: '123', 
  server: '127.0.0.1',
  port: 1433, 
  database: 'P2_Productos',
  options: {
    encrypt: false,
    trustServerCertificate: false
  }
};

const db = sql.connect(config)
  .then(pool => {
    console.log('Conexión exitosa a SQL Server');
    return pool;
  })
  .catch(err => {
    console.error('Error de conexión o consulta:', err);
  });

export default db;