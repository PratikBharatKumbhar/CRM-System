package com.pratik.crm.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pratik.crm.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
	long count();

}