module.exports = {
  ROLES: {
    USER: "user",
    ADMIN: "admin",
  },
  COOKIE_OPTIONS: {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
  },
};
