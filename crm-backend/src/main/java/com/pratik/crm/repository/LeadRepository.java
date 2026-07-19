//package com.pratik.crm.repository;
//
//import org.springframework.data.jpa.repository.JpaRepository;
//
//import com.pratik.crm.entity.Lead;
//
//public interface LeadRepository extends JpaRepository<Lead, Long> {
//
//}
package com.pratik.crm.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pratik.crm.entity.Lead;
import com.pratik.crm.entity.LeadStatus;

public interface LeadRepository extends JpaRepository<Lead, Long> {

    Optional<Lead> findByEmail(String email);

    List<Lead> findByCompany(String company);

    List<Lead> findByStatus(LeadStatus status);

    List<Lead> findByAssignedTo(String assignedTo);

    long countByStatus(LeadStatus status);

}