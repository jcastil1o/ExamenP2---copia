import express from 'express'
import router from './routers/productRouter.js';
const app = express();
const port = 1150;

app.use(express.json());

app.use('/precios', router)


app.listen(port, () =>{
    console.log('server activo');
})