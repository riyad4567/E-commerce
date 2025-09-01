package com.Riyad.E_Commerce_Backend.service;

import com.Riyad.E_Commerce_Backend.exception.UserException;
import com.Riyad.E_Commerce_Backend.model.User;

public interface UserService {
    public User findUserById(Long userId) throws UserException;

    public User findUserProfileByJwt(String jwt) throws UserException;


}
