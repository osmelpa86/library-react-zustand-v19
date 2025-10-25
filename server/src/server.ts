import {app} from "./app";
import {connectMongo} from "./database/mongoose";

async function boostrap() {
    await connectMongo();
    const port = Number(process.env.PORT) || 3000;
    app.listen(port, () => console.log(`Library Api: ${port}`));
}

boostrap().catch((error) => {
    console.log('Failed start server', error);
    process.exit(1);
});