const { read_file, write_file } = require("../fs/file-manager");
const { v4 } = require("uuid");
// get
const getAllRunners = (req, res) => {
  try {
    const fileData = read_file("data.json");
    res.status(200).json(fileData);
  } catch (error) {
    console.log(error.message);
  }
};

//get_one
const getOneRunner = (req, res) => {
  try {
        const { id } = req.params;
    const fileData = read_file("data.json");
    const foundData = fileData.find((item) => item.id === id);

    if (!foundData) {
      return res.status(404).json({
        message: "data not found",
      });
    }
    res.status(200).json(foundData);
  } catch (error) {
    console.log(error.message);
  }
};

//add
const addRunner = (req, res) => {
  try {
    try {
      const { name, age, occupation, speed } = req.body;
      const fileData = read_file("data.json");

      fileData.push({
        id: v4(),
        name,
        age,
        occupation,
        speed,
      });

      write_file("data.json", fileData);
      res.status(201).json({
        message: "added new data",
      });
    } catch (error) {
      console.log(error.message);
    }
  } catch (error) {
    console.log(error.message);
  }
};

//update
const updateRunner = (req, res) => {
  try {
    const { name, age, occupation, speed } = req.body;
    const { id } = req.params;
    const fileData = read_file("data.json");

    const foundData = fileData.find((item) => item.id === id);

    if (!foundData) {
      return res.status(
        (404).json({
          message: "data not found",
        })
      );
    }
    fileData.forEach((item) => {
      if (item.id === id) {
        item.name = name ? name : item.name;
        item.age = age ? age : item.age;
        item.occupation = occupation ? occupation : item.occupation;
        item.speed = speed ? speed : item.speed;
      }
    });
    write_file("data.json", fileData);
    res.status(201).json({
      message: "updated data",
    });
  } catch (error) {
    console.log(error.message);
  }
};

//delete
const deleteRunner = (req, res) => {
  try {
    const { id } = req.params;
    const fileData = read_file("data.json");

    const foundData = fileData.find((item) => item.id === id);

    if (!foundData) {
      return res.status(
        (404).json({
          message: "data not found",
        })
      );
    }
    fileData.forEach((item, idx) => {
      if (item.id === id) {
        fileData.splice(idx, 1);
      }
    });
    write_file("data.json", fileData);
    res.status(201).json({
      message: "deleted data",
    });
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = {
  getAllRunners,
  getOneRunner,
  addRunner,
  updateRunner,
  deleteRunner,
};
