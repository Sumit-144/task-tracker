import { type Request, type Response, type NextFunction } from "express";
import { loginUser, logoutUser, refreshAccessToken, registerUser } from "../services/auth.service.js";
import { AppError } from "../utils/AppError.js";

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};


export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { accessToken, refreshToken, user} = await loginUser(req.body);
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({
      message: "Login successful",
      accessToken,
      user
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req: Request, res: Response, next: NextFunction) => {
  try{
    // 1. Reading refresh token from the cookie
    const token = req.cookies.refreshToken;
    
    if(!token){
      throw new AppError("No refresh token", 401);
    }

    // 2. Call service
    const {accessToken, refreshToken, user} = await refreshAccessToken(token);

    // 3. Set cookie
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    // 4. Return new access token
    res.json({
      accessToken,
      user
    });
    
  }catch(error){
    next(error)
  }
}

export const logout = async (req: Request, res: Response, next: NextFunction) => {
  try{
    // 1. Read refresh token from the cookie
    const token = req.cookies.refreshToken;

    // 2. If token found then delete the token
    if(token){
      await logoutUser(token);
    }

    // 3. Delete the cookie regardless
    res.clearCookie('refreshToken',{
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    })


    // 4. Return response
    res.json({ message: 'Logged out successfully'});
  }catch(error){
    next(error)
  }
}
