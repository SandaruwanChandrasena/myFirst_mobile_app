import admin from "../firebaseAdmin.js";

export default async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    // Expect: Authorization: Bearer <TOKEN>
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized: Missing token" });
    }

    const token = authHeader.split(" ")[1];

    // Verify token with Firebase Admin
    const decoded = await admin.auth().verifyIdToken(token);

    // Attach user data to request
    req.user = decoded; // contains uid, email, etc.

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
}
