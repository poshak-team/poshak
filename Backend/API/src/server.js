import express from "express"
import config from "./config/config.js";

const app = express();

app.get("/",  (req, res) => {

   res.json({
      status : "OK",
      name : "Poshak api",
      port : config.port
   })
});

app.listen(config.port, ()=>{
    console.log(`server is running at port ${config.port}...`);
})