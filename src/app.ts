import express from "express";
import path from "path";
import router from "./router";
import routerAdmin from "./router-admin";
import morgan from "morgan";
import { MORGAN_FORMAT } from "./libs/config";

import session from "express-session";
import ConnectMongoDB from "connect-mongodb-session";

const MongoDBStore = ConnectMongoDB(session);
const store = new MongoDBStore({
  uri: String(process.env.MONGO_URL as string),
  collection: "sessions",
});

/** 1-ENTRANCE  */
const app = express();
app.use(express.static(path.join(__dirname, "public"))); //degisn pattern -  public folderni tashqariga ochiqlayabdi
app.use(express.urlencoded({ extended: true })); //middleware design pattern hisoblanadi, traditional patternga xizmat qiladi
app.use(express.json()); //rest api uchun xizmat qiladi, json formatdagi data bilan ishlash uchun
app.use(morgan(MORGAN_FORMAT)); //logging standartlari uchun xizmat qiladi,

/** 2-SESSIONS */ //1. Authentication Passporti borligi, 2. Atuhorization - Passporti borligi va uning ichini ham tekshiradi (huquqi borligi)
app.use(
  session({
    secret: "This is a secret",
    cookie: {
      maxAge: 1000 * 3600 * 3, // 3h
    },
    store: store,
    resave: true,
    saveUninitialized: true,
  }),
);

/** 3-VIEWS */
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

/** 4-ROUTERS */
app.use("/admin", routerAdmin); // Adminka loyihasi frontendi EJS
app.use("/", router); // Haridor loyihasi REACT

export default app;
