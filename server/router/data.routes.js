const {Router} = require("express")
const { getAllRunners, getOneRunner, addRunner, updateRunner, deleteRunner, getAllYIM, getOneYIM, addYIM, updateYIM, deleteYIM} = require("../controller/data.controller")

const dataRouter = Router()

dataRouter.get("/get_all_runners", getAllRunners)
dataRouter.get("/get_one_runner/:id", getOneRunner)
dataRouter.post("/add_runner", addRunner)
dataRouter.put("/update_runner/:id", updateRunner)
dataRouter.delete("/delete_runner/:id", deleteRunner)

//           qoshimcha

dataRouter.get("/get_all_YIM", getAllYIM)
dataRouter.get("/get_one_YIM/:id", getOneYIM)
dataRouter.post("/add_YIM", addYIM)
dataRouter.put("/update_YIM/:id", updateYIM)
dataRouter.delete("/delete_YIM/:id", deleteYIM)



module.exports = dataRouter