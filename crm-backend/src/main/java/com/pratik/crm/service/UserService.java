//package com.pratik.crm.service;
//
//import java.util.List;
//
//import com.pratik.crm.entity.User;
//
//public interface UserService {
//
//    User saveUser(User user);
//
//    List<User> getAllUsers();
//
//    User getUserById(Long id);
//
//    User updateUser(Long id, User user);
//
//    void deleteUser(Long id);
//
//}

package com.pratik.crm.service;

import java.util.List;

import com.pratik.crm.entity.User;

public interface UserService {

    User saveUser(User user);

    List<User> getAllUsers();

    User getUserById(Long id);

    User updateUser(Long id, User user);

    void deleteUser(Long id);
    
    User getCurrentUser();

}