const {Router} = require("express")
const { getAllRunners, getOneRunner, addRunner, updateRunner, deleteRunner, getAllYIM, getOneYIM, addYIM, updateYIM, deleteYIM, getAllchess, getOnechess, addchess, updatechess, deletechess} = require("../controller/data.controller")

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


dataRouter.get("/get_all_chess", getAllchess)
dataRouter.get("/get_one_chess/:id", getOnechess)
dataRouter.post("/add_chess", addchess)
dataRouter.put("/update_chess/:id", updatechess)
dataRouter.delete("/delete_chess/:id", deletechess)


module.exports = dataRouter