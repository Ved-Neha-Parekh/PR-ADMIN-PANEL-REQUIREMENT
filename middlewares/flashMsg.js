const flashMsg = (req, res, next) => {
  const successMsg = req.flash("success");
  const errorMsg = req.flash("error");

  console.log("--------------------------------");
  console.log("📢 [Middleware Check]");
  console.log("Session ID:", req.sessionID); // Kya ID same hai?
  console.log("Success Msg:", successMsg);
  console.log("Error Msg:", errorMsg);
  console.log("--------------------------------");

  res.locals.success = successMsg;
  res.locals.error = errorMsg;

  next();
};

export default flashMsg;