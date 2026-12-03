import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import posts from "./routes/posts.js";
import logger from "./middlewear/logger.js";
import errorHandler from "./middlewear/error.js";
import notFound from "./middlewear/notFound.js";
const port = process.env.PORT || 8000;

//Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Body parcer middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }))

// setup static folder
app.use(express.static(path.join(__dirname, 'public')));

//Logger middlewear
app.use(logger);

//Routes
app.use('/api/posts', posts);


// Error handler
app.use(notFound);
app.use(errorHandler);



app.listen(port, () => console.log(`Server is running on port ${port}`));

