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

//                                                          qoshimcha  

const getAllYIM = async (req, res) => {
  try {
    const YIM = read_file("YIMrank.json");
    res.status(200).json(YIM);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get one

const getOneYIM = async (req, res) => {
  try {
    const { id } = req.params;
    const YIM = read_file("YIMrank.json");
    const foundYIM = YIM.find((item) => item.id === id);

    if (!foundYIM) {
      return res.status(404).json({
        message: "YIM not found",
      });
    }
    res.status(200).json(foundYIM);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//post

const addYIM = async (req, res) => {
  try {
    const { name, population, GDP, PPP, rank} = req.body;
    const fileData = read_file("YIMrank.json");
    fileData.push({
      id: v4(),
      name,
      population,
      GDP,
      PPP,
      rank
    });

    write_file("YIMrank.json", fileData);
    res.status(201).json({
      message: "added new YIM",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//put

const updateYIM = async (req, res) => {
  try {
    const { name, population, GDP, PPP, rank} = req.body;
    const { id } = req.params;
    const YIM = read_file("YIMrank.json");
    const foundYIM = YIM.find((item) => item.id === id);
    if (!foundYIM) {
      return res.status(404).json({
        message: "YIM not found",
      });
    }
    YIM.forEach((item) => {
      if (item.id === id) {
        item.name = name ? name : item.name;
        item.population = population ? population : item.population;
        item.GDP = GDP ? GDP : item.GDP;
        item.PPP = PPP ? PPP : item.PPP;
        item.rank = rank ? rank : item.rank;
      }
    });

    write_file("YIMrank.json", YIM);
    res.status(200).json({
      message: "updated",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//delete

const deleteYIM = async (req, res) => {
  try {
    const { id } = req.params;
    const YIM = read_file("YIMrank.json");
    const foundYIM = YIM.find((item) => item.id === id);
    if (!foundYIM) {
      return res.status(404).json({
        message: "YIM not found",
      });
    }
    YIM.forEach((item, idx) => {
      if (item.id === id) {
        YIM.splice(idx, 1);
      }
    });

    write_file("YIMrank.json", YIM);
    res.status(200).json({
      message: "deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//                                   chess
 //get
const getAllchess = async (req, res) => {
  try {
    const chess = read_file("chess.json");
    res.status(200).json(chess);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get one

const getOnechess = async (req, res) => {
  try {
    const { id } = req.params;
    const chess = read_file("chess.json");
    const foundchess = chess.find((item) => item.id === id);

    if (!foundchess) {
      return res.status(404).json({
        message: "chess not found",
      });
    }
    res.status(200).json(foundchess);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//post

const addchess = async (req, res) => {
  try {
    const { name, age, fide, GM, rank} = req.body;
    const fileData = read_file("chess.json");
    fileData.push({
      id: v4(),
      name,
      age,
      fide,
      GM,
      rank
    });

    write_file("chess.json", fileData);
    res.status(201).json({
      message: "added new chess",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//put

const updatechess = async (req, res) => {
  try {
    const { name, age, fide, GM, rank} = req.body;
    const { id } = req.params;
    const chess = read_file("chess.json");
    const foundchess = chess.find((item) => item.id === id);
    if (!foundchess) {
      return res.status(404).json({
        message: "chess not found",
      });
    }
    chess.forEach((item) => {
      if (item.id === id) {
        item.name = name ? name : item.name;
        item.age = age ? age : item.population;
        item.fide = fide ? fide : item.fide;
        item.GM = GM ? GM : item.GM;
        item.rank = rank ? rank : item.rank;
      }
    });

    write_file("chess.json", chess);
    res.status(200).json({
      message: "updated",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//delete

const deletechess = async (req, res) => {
  try {
    const { id } = req.params;
    const chess = read_file("chess.json");
    const foundchess = chess.find((item) => item.id === id);
    if (!foundchess) {
      return res.status(404).json({
        message: "chess not found",
      });
    }
    chess.forEach((item, idx) => {
      if (item.id === id) {
        chess.splice(idx, 1);
      }
    });

    write_file("chess.json", chess);
    res.status(200).json({
      message: "deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  getAllRunners,
  getOneRunner,
  addRunner,
  updateRunner,
  deleteRunner,
  getAllYIM,
  getOneYIM,
  addYIM,
  updateYIM,
  deleteYIM,
  getAllchess,
  getOnechess,
  addchess,
  updatechess,
  deletechess
};
