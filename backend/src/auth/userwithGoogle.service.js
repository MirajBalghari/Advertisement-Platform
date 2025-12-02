import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { envConfig } from "../configs/envConfig.js";
import UserModel from "./user.model.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: envConfig.google_client_id,
      clientSecret: envConfig.google_client_secret,
      callbackURL: `${envConfig.backend_url}/auth/google/callback`,
      scope: ["profile", "email"],
    },
    async function (accessToken, refreshToken, profile, cb) {
      try {
        const googleEmail = profile.emails[0].value;

        let existingGoogleUser = await UserModel.findOne({
          googleId: profile.id,
        });

        if (existingGoogleUser) {
          return cb(null, existingGoogleUser);
        }

        let existingEmailUser = await UserModel.findOne({ email: googleEmail });

        if (existingEmailUser) {
          existingEmailUser.googleId = profile.id;
          existingEmailUser.isVerified = true;
          await existingEmailUser.save();

          return cb(null, existingEmailUser);
        }

        const newUser = await UserModel.create({
          name: profile.displayName,
          email: googleEmail,
          googleId: profile.id,
          isVerified: true,
        });

        return cb(null, newUser);
      } catch (error) {
        console.log(error);
        return cb(error, null);
      }
    }
  )
);

export default passport;
