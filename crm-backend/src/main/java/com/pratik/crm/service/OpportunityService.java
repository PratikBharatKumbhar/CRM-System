package com.pratik.crm.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.pratik.crm.entity.Opportunity;

public interface OpportunityService {

    Opportunity saveOpportunity(Opportunity opportunity);

    List<Opportunity> getAllOpportunities();

    Opportunity getOpportunityById(Long id);

    Opportunity updateOpportunity(Long id, Opportunity opportunity);

    void deleteOpportunity(Long id);

    Opportunity getOpportunityByEmail(String email);

    List<Opportunity> getByCompany(String company);

    List<Opportunity> getByStage(String stage);

    List<Opportunity> getByCustomerName(String customerName);

    Page<Opportunity> getOpportunities(Pageable pageable);
}