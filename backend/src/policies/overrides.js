function allowSelf(paramName = 'id') {
  return (req) => req.user && req.user.sub === req.params[paramName];
}

module.exports = {
  allowSelf
};

