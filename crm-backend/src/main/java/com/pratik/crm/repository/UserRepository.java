//package com.pratik.crm.repository;
//
//import java.util.Optional;
//
//import org.springframework.data.jpa.repository.JpaRepository;
//
//import com.pratik.crm.entity.User;
//
//public interface UserRepository extends JpaRepository<User, Long> {
//	
//	boolean existsByEmail(String email);
//
//    Optional<User> findByEmail(String email);
//    
//    long count();
//}

package com.pratik.crm.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pratik.crm.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
	
	boolean existsByEmail(String email);

    Optional<User> findByEmail(String email);
    
    long count();
}