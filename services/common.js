const passport = require("passport");
exports.isAuth = (req, res, done) => {
  return passport.authenticate("jwt");
};

exports.sanitizeUser = (user) => {
  return { id: user.id, role: user.role };
};

exports.cookieExtractor = function (req) {
  let token = null;
  // if (req && req.cookies) {
  //   token = req.cookies["jwt"];
  // }
  // console.log(token);

  //TODO : this is temporary token for testing without cookie
  token =  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODc2ZjE1YjllZWMyNmRhZjM4ZGE2MSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU1NTc2MDQ3fQ.9tG9P5-qoRt0orVDTHimwBKo8zRl-X-0oZUd_JMsIIg";
  return token;
};
