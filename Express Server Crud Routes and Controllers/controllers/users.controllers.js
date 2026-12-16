import users from "../resources/users.db.js";

const allUser = (req, res) => {
  console.log(req.url);
  res.json(users);
};

const soloUser = (req, res) => {
  console.log(req.url);

  let { id } = req.params;
  //   console.log(typeof id);
  const singleUser = users.find((user) => user.id === parseInt(id));
  //   console.log(singleUser);
  if (!singleUser) {
    res.status(404).send("User Not Found !");
  } else {
    res.json(singleUser);
  }
};

const createUser = (req, res) => {
  console.log(req.url);
  console.log(req.body);

  let { name, email } = req.body;
  console.log(name, email, users.length);

  users.push({ id: users.length + 1, name, email });

  res.status(201).json({
    message: `New Data inserted ${name}`,
  });
};

const updateUser = (req, res) => {
  console.log(req.url);

  const { id } = req.params;
  const { name, email } = req.body;

  const singleUser = users.find((user) => user.id === parseInt(id));
  console.log(singleUser);

  if (!singleUser) {
    res.status(404).send("User Not Found !");
  } else {
    singleUser.name = name;
    singleUser.email = email;

    res.json({
      message: `Data updated ${name} ,${email}`,
    });
  }
};

const deleteUser = (req, res) => {
  console.log(req.url);

  const { id } = req.params;

  const userIndex = users.findIndex((user) => user.id === parseInt(id));
  //   console.log(userIndex);
  if (userIndex === -1) {
    res.status(404).send(`user Not Found : ${userIndex}`);
  } else {
    users.splice(userIndex, 1);
    res.send(`Deleted user index : ${userIndex}`);
  }
};

export { allUser, soloUser, createUser, updateUser, deleteUser };
