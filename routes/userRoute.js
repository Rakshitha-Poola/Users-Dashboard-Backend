import express from 'express'
import { addUser, deleteUser, getAllUser, getUserById, updateUser } from '../controllers/userController.js'

const router = express.Router()

router.post("/addUser", addUser)
router.get("/allUsers", getAllUser)
router.get("/userDetails/:id", getUserById)
router.patch("/userUpdate/:id", updateUser)
router.delete("/deleteUser/:id", deleteUser)
export default router