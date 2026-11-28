import app from './app.js';
import config from './config/env.js';


const PORT = config.PORT || 5000;

const main = async () => {

    app.listen(PORT, () => {
        console.log(`Server is running on port http://localhost:${PORT}`);
    });

};

main();