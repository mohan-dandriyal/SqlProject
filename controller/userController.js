
import { userModel } from '../modul/userModel.js';



const getUsers = async (req, res) => {
  try {
    const result = await userModel.getAll()
    res.json(result);
  } catch (error) {
    console.error("DB query error:", error);
    res.status(500).json({ message: "Database query failed" });
  }
};

const createUser = async(req, res) => {
  const {Email, Name} = req.body;
  
  try {
   const result = await userModel.update(req.body)
   res.send(result)

  } catch (error) {
    res.status(500).json({ message: "Database query failed" });
  }
};

const updateUser = async(req, res) => {
  const {id} = req.params;
  
  try {
   const result = await userModel.update(req.body, id)
   res.send(result)

  } catch (error) {
    res.status(500).json({ message: "Database query failed" });
  }
};

const deleteUser = async(req, res) => {
  const {id} = req.params;
  
  try {
   const result = await userModel.delete(id)
   res.send(result)

  } catch (error) {
    res.status(500).json({ message: "Database query failed" });
  }
};

export {
  createUser,
  updateUser,
  deleteUser,
  getUsers,
}