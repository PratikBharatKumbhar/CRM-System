package com.pratik.crm.service;

import com.pratik.crm.dto.LoginRequest;
import com.pratik.crm.dto.RegisterRequest;
import com.pratik.crm.dto.UserResponse;

public interface AuthService {

    UserResponse register(RegisterRequest request);

    String login(LoginRequest request);

}