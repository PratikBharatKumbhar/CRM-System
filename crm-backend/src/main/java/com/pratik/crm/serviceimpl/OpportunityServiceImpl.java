package com.pratik.crm.serviceimpl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.pratik.crm.entity.Opportunity;
import com.pratik.crm.exception.ResourceNotFoundException;
import com.pratik.crm.repository.OpportunityRepository;
import com.pratik.crm.service.OpportunityService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

@Service
public class OpportunityServiceImpl implements OpportunityService {

    private final OpportunityRepository opportunityRepository;

    public OpportunityServiceImpl(OpportunityRepository opportunityRepository) {
        this.opportunityRepository = opportunityRepository;
    }

    @Override
    public Opportunity saveOpportunity(Opportunity opportunity) {
        return opportunityRepository.save(opportunity);
    }

    @Override
    public List<Opportunity> getAllOpportunities() {
        return opportunityRepository.findAll();
    }

    @Override
    public Opportunity getOpportunityById(Long id) {
        return opportunityRepository.findById(id)
        		.orElseThrow(() ->
                new ResourceNotFoundException("Opportunity not found with id: " + id));
    }

    @Override
    public Opportunity updateOpportunity(Long id, Opportunity opportunity) {

        Opportunity existing = getOpportunityById(id);

        existing.setOpportunityName(opportunity.getOpportunityName());
        existing.setCustomerName(opportunity.getCustomerName());
        existing.setEmail(opportunity.getEmail());
        existing.setCompany(opportunity.getCompany());
        existing.setAmount(opportunity.getAmount());
        existing.setStage(opportunity.getStage());
        existing.setExpectedCloseDate(opportunity.getExpectedCloseDate());
        existing.setActive(opportunity.getActive());

        return opportunityRepository.save(existing);
    }

    @Override
    public void deleteOpportunity(Long id) {
        Opportunity opportunity = getOpportunityById(id);
        opportunityRepository.delete(opportunity);
    }

    @Override
    public Opportunity getOpportunityByEmail(String email) {
        return opportunityRepository.findByEmail(email)
        		.orElseThrow(() ->
                new ResourceNotFoundException("Opportunity not found with email: " + email));     
    }

    
    
    @Override
    public Page<Opportunity> getOpportunities(Pageable pageable) {
        return opportunityRepository.findAll(pageable);
    }

    @Override
    public List<Opportunity> getByStage(String stage) {
        return opportunityRepository.findByStage(stage);
    }

    @Override
    public List<Opportunity> getByCompany(String company) {
        return opportunityRepository.findByCompany(company);
    }
    
    @Override
    public List<Opportunity> getByCustomerName(String customerName) {
        return opportunityRepository.findByCustomerName(customerName);
    }
    
}