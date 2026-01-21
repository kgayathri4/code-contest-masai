const express = require("express");

const productRoutes = require("./routes/products.routes");
const orderRoutes = require("./routes/orders.routes");
const analyticsRoutes = require("./routes/analytics.routes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/analytics", analyticsRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
