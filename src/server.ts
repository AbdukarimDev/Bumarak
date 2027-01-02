import dotenv from "dotenv"; //external package, bizga abyekt beradi va environmental variablelarni yuklab beradi.
dotenv.config();
import app from "./app";
import mongoose from "mongoose"; // backend bilan databaseni bizga bog'lab beradi.

//TCP connection
mongoose
  .connect(process.env.MONGO_URL as string, {})
  .then((data) => {
    //muvaffaqiyatli bog'lansa then ishga tushadi, agar bog'lanmasa catch ishga tushadi
    console.log("MongoDB connection succed");
    const PORT = process.env.PORT ?? 3011;
    app.listen(PORT, function () {
      console.info(`The server is running successfully on port: ${PORT}`);
      console.info(`Admin project on http://localhost:${PORT}/admin \n`);
    });
  })
  .catch((err) => console.log("ERROR on connection MongoDB", err));
