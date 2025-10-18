import { app } from "./server";

const PORT = 3000 ;
// start server
app.listen(PORT, () => {
  console.log("Welcome to Ethereal Jewelry API 💎");
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`API documentation: http://localhost:${PORT}/api-docs`);
});

//npm run dev (nodemon)