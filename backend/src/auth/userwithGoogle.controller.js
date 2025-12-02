import { envConfig } from "../configs/envConfig.js";

export const googleCallbackController = async (req, res) => {
  try {
    const user = req.user;
    const token = await user.generateToken();
    const option = {
      httpOnly: true,
      maxAge: 5 * 24 * 60 * 60 * 1000,
      sameSite: "Strict",
      secure: true,
    };
    res.status(200).cookie("token", token, option);
    return res.redirect(
      `${
        envConfig.frontend_url
      }/google-success?access_token=${token}?&user=${encodeURIComponent(
        JSON.stringify(user)
      )}`
    );
  } catch (error) {
    return res.redirect(envConfig.frontend_url + "/login");
  }
};
