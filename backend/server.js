import app from './app.js';

app.listen(process.env.PORT , () => {
    console.log(`Le serveur démarre sur le ${process.env.PORT}`);
});