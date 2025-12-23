import mongoose from 'mongoose';

export const dbConnection = () => {
    mongoose.connect(process.env.MONGO_URI, {
        dbName:"RESTAURANT",
    }).then(() => {
        console.log("Connexion à la base de données réussie");
    }).catch((error) => {
        console.log("Connexion à la base de données échouée:", error);
    });
     };