const validateUser = (userdata, login = false) => {
  var users = JSON.parse(localStorage.database).users;
  for (var i = 0; i < users.length; i++) {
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
    let newdatabase = JSON.parse(localStorage.database);
    newdatabase.users.push(userdata);
    localStorage.database = JSON.stringify(newdatabase);
    alert("user registered");
  } else {
    alert("user already exists");
  }
};

const login = (userdata) => {
  if (validateUser(userdata)) {
    alert("logged in");
    // create token
    // save cookies
  } else {
    alert("invalid login");
  }
};
