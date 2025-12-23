import express from 'express';
import { engine } from 'express-handlebars';
import router from './router.js'

const app = express();

app.use(express.urlencoded({ extended: true }));

app.engine(".hbs", engine({ extname: ".hbs", defaultLayout: false, partialsDir: './views/partials' }));
app.set("view engine", ".hbs");
app.set("views", "./views");

app.use(express.static('public'));
app.use(express.static('views'));

app.use(router);




const PORT = 7000;

app.listen(PORT, () => console.log(`Initialised in port ${PORT}`))