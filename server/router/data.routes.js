const {Router} = require("express")
const { getAllRunners, getOneRunner, addRunner, updateRunner, deleteRunner} = require("../controller/data.controller")

const dataRouter = Router()

dataRouter.get("/get_all_runners", getAllRunners)
dataRouter.get("/get_one_runner/:id", getOneRunner)
dataRouter.post("/add_runner", addRunner)
dataRouter.put("/update_runner/:id", updateRunner)
dataRouter.delete("/delete_runner/:id", deleteRunner)

module.exports = dataRouter