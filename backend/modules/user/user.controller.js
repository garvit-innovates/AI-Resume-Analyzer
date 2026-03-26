const userServices = require ("./user.service");

exports.register = async (req, res ) => {
  try{
    const user = await userServices.registerUser(req.body);
    // res.json(user)
    res.json({
  id: user._id,
  name: user.name,
  email: user.email
});
  } catch (err) {
    res.status(400).json({message:err.message});
  }
};

exports.login = async (req, res) =>{
  try{
    const data = await userServices.loginUser(req.body);
    res.json(data);
  } catch (err) { res.status(400).json({message:err.message});
}};