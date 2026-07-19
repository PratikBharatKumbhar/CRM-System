package com.pratik.crm.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.pratik.crm.entity.Opportunity;

public interface OpportunityRepository extends JpaRepository<Opportunity, Long> {

    Optional<Opportunity> findByEmail(String email);

    List<Opportunity> findByCompany(String company);

    List<Opportunity> findByStage(String stage);
    
    List<Opportunity> findByCustomerName(String customerName);

    Page<Opportunity> findAll(Pageable pageable);
    
    long count();
}