package com.pratik.crm.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.pratik.crm.entity.User;
import com.pratik.crm.entity.Role;
import com.pratik.crm.exception.ResourceNotFoundException;
import com.pratik.crm.repository.UserRepository;
import com.pratik.crm.service.UserService;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Override
    public User saveUser(User user) {

        // Prevent creating another Admin
        if (user.getRole() == Role.ADMIN) {
            throw new RuntimeException(
                    "Admin cannot be created.");
        }

        user.setPassword(
                passwordEncoder.encode(user.getPassword()));

        user.setActive(true);

        return userRepository.save(user);

    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found with id: " + id));
    }

    @Override
    public User updateUser(Long id, User user) {

        User existingUser = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id: " + id));

        // Protect Admin account
        if (existingUser.getRole() == Role.ADMIN) {
            throw new RuntimeException("Admin account cannot be modified.");
        }

        existingUser.setFirstName(user.getFirstName());

        existingUser.setLastName(user.getLastName());

        existingUser.setPhone(user.getPhone());

        existingUser.setRole(user.getRole());

        existingUser.setActive(user.getActive());

        return userRepository.save(existingUser);
    }


    @Override
    public void deleteUser(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found with id: " + id));

        userRepository.delete(user);
    }
    
    @Override
    public User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found"));

    }
}