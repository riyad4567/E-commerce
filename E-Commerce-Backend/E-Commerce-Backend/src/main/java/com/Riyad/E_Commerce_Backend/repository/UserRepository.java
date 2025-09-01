package com.Riyad.E_Commerce_Backend.repository;

import com.Riyad.E_Commerce_Backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;


public interface UserRepository extends JpaRepository<User, Long> {
    public User findByEmail(String email);
}
