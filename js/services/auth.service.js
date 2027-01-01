import db from "./storage.service.js";

const validateUser = (userdata, login = false) => {
  let users = db.users;
  //todo تكمل
  for (let i = 0; i < users.length; i++) {
    if (users[i].username === userdata.username) {
      return login ? users[i].password === userdata.password : true;
    }
  }
  return false;
};

const validateUserName = (username) => {
  return username.length > 2;
};

const validatePassword = (password) => {
  return password.length > 7;
};

const register = (userdata) => {
  if (!validateUser(userdata)) {
    db.addUser(userdata);
    alert("user registered");
  } else {
    alert("user already exists");
  }
};

const login = (userdata) => {
  if (validateUser(userdata, true)) {
    alert("logged in");
    // create token
    // save cookies
  } else {
    alert("invalid login");
  }
};

export { login, register };