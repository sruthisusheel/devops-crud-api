const express = require("express");
const authenticate = require("../middleware/auth");

const router = express.Router();

const { getUsers,createUser,updateUser,deleteUser } = require("../controllers/userController");

router.get("/", authenticate, getUsers);
router.post("/", authenticate, createUser);
router.put("/:id",authenticate, updateUser);
router.delete("/:id",authenticate, deleteUser);

module.exports = router;
