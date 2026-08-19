// import jwt from "jsonwebtoken";

// export const getAuthToken = async (userId) => {
//   try {
//     return jwt.sign(
//       { userId },
//       process.env.JWT_SECRET_KEY,
//       { expiresIn: "7d" }
//     );
//   } catch (error) {
//     console.log("error-", error);
//   }
// };


import jwt from "jsonwebtoken";

export const getAuthToken = async (userId) => {
  try {
    return jwt.sign(
      { userId },  // Keep consistent with your middleware
      process.env.JWT_SECRET_KEY,
      { expiresIn: "7d" }
    );
  } catch (error) {
    console.log("error-", error);
    throw error; 
  }
};