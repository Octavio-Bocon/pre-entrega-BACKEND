import express from "express";
import { engine } from "express-handlebars";
import { createServer } from "http";
import { Server } from "socket.io";

import ProductManager from "./managers/ProductManager.js";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const productManager = new ProductManager("./src/data/products.json");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("src/public"));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.set("io", io);

app.use("/", viewsRouter);
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

io.on("connection", async (socket) => {
  console.log("Cliente conectado");

  // Enviar lista inicial
  socket.emit("productsUpdated", await productManager.getProducts());

  // Agregar producto
  socket.on("addProduct", async (product) => {
    await productManager.addProduct(product);

    io.emit(
      "productsUpdated",
      await productManager.getProducts()
    );
  });

  // Eliminar producto
  socket.on("deleteProduct", async (id) => {
    await productManager.deleteProduct(Number(id));

    io.emit(
      "productsUpdated",
      await productManager.getProducts()
    );
  });
});

httpServer.listen(8080, () => {
  console.log("Servidor funcionando en puerto 8080");
});