import app from './app.js';
import { initDB } from './config/db.js';
import config from './config/env.js';


const PORT = config.PORT || 5000;

const main = async () => {

    await initDB();
    app.listen(PORT, () => {
        console.log(`Server is running on port http://localhost:${PORT}`);
    });

};

main();