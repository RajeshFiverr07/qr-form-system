package com.example.qrform.service;

import com.example.qrform.entity.User;
import com.example.qrform.repository.UserRepository;
import com.example.qrform.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public String register(User user) {
        if(repo.findByUsername(user.getUsername()) != null) {
            return "Username already exists";
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("ADMIN");
        repo.save(user);

        return "User Registered Successfully";
    }

    public String login(User user) {
        User dbUser = repo.findByUsername(user.getUsername());

        if(dbUser != null && passwordEncoder.matches(user.getPassword(), dbUser.getPassword())) {
            return jwtUtil.generateToken(dbUser.getUsername());
        }
        return "Invalid Credenitals";
    }
}
