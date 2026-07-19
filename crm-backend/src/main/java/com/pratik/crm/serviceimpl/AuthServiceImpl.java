package com.pratik.crm.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.pratik.crm.dto.LoginRequest;
import com.pratik.crm.dto.RegisterRequest;
import com.pratik.crm.dto.UserResponse;
import com.pratik.crm.entity.Role;
import com.pratik.crm.entity.User;
import com.pratik.crm.repository.UserRepository;
import com.pratik.crm.service.AuthService;
import com.pratik.crm.util.JwtUtil;
import com.pratik.crm.exception.AccountDeactivatedException;

@Service
public class AuthServiceImpl implements AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public UserResponse register(RegisterRequest request) {

        User user = new User();

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());

        user.setPassword(passwordEncoder.encode(request.getPassword()));

        user.setPhone(request.getPhone());

        user.setRole(Role.SALES_EXECUTIVE);

        user.setActive(true);

        User savedUser = userRepository.save(user);

        UserResponse response = new UserResponse();

        response.setId(savedUser.getId());
        response.setFirstName(savedUser.getFirstName());
        response.setLastName(savedUser.getLastName());
        response.setEmail(savedUser.getEmail());
        response.setPhone(savedUser.getPhone());
        response.setRole(savedUser.getRole());

        return response;
    }

    @Override
    public String login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid Password");
        }
        
        if (!user.getActive()) {
            throw new AccountDeactivatedException(
                    "Your account has been deactivated. Please contact the administrator."
            );
        }

        return jwtUtil.generateToken(user.getEmail());
    }

}