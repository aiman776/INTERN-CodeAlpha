const express = require("express");
const app = express();
const cors = require("cors");

const authRouter = require("./routes/auth_router");
const connectDB = require("./utils/db");
const errorMiddleware = require("./middlewares/error-middleware");
const product = require('./routes/productRoutes');
const order = require('./routes/orderRoutes')

app.use(cors()); // 👈 simple
const corsOptions = {
  origin: "http://localhost:5173",
  methods: "GET, POST, PUT, DELETE, PATCH, HEAD",
  credentials: true,
};
// ✅ Middleware
app.use(cors(corsOptions));
app.use(express.json());
// ✅ Routes
app.use("/api/auth", authRouter);
// ✅ Error middleware (always last)
app.use(errorMiddleware);
app.use('/api/products', product );
app.use('/api/orders', order );
const PORT = 7000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`);
  });
});
