export default function handler(req, res) {

  const { username, password } = req.query;

  if (!username || !password) {
    return res.status(400).json({
      error: "Missing username or password"
    });
  }

  console.log("Login:", username, password);

  res.status(200).json({
    success: true,
    username: username
  });

}
