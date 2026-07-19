package com.pratik.crm.serviceimpl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.pratik.crm.entity.Lead;
import com.pratik.crm.entity.LeadStatus;
import com.pratik.crm.exception.ResourceNotFoundException;
import com.pratik.crm.repository.LeadRepository;
import com.pratik.crm.service.LeadService;

@Service
public class LeadServiceImpl implements LeadService {

    private final LeadRepository leadRepository;

    public LeadServiceImpl(LeadRepository leadRepository) {
        this.leadRepository = leadRepository;
    }

    @Override
    public Lead saveLead(Lead lead) {
        return leadRepository.save(lead);
    }

    @Override
    public List<Lead> getAllLeads() {
        return leadRepository.findAll();
    }

    @Override
    public Lead getLeadById(Long id) {
        return leadRepository.findById(id)
        		.orElseThrow(() ->
                new ResourceNotFoundException("Lead not found with id: " + id));
    }

    @Override
    public Lead updateLead(Long id, Lead lead) {

        Lead existingLead = getLeadById(id);

        existingLead.setFirstName(lead.getFirstName());
        existingLead.setLastName(lead.getLastName());
        existingLead.setEmail(lead.getEmail());
        existingLead.setPhone(lead.getPhone());
        existingLead.setCompany(lead.getCompany());
        existingLead.setSource(lead.getSource());
        existingLead.setStatus(lead.getStatus());
        existingLead.setAssignedTo(lead.getAssignedTo());
        existingLead.setActive(lead.getActive());

        return leadRepository.save(existingLead);
    }

    @Override
    public void deleteLead(Long id) {

        Lead lead = getLeadById(id);

        leadRepository.delete(lead);
    }
    
    //extra
    @Override
    public Lead getLeadByEmail(String email) {

        return leadRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Lead not found"));
    }
    
    @Override
    public List<Lead> getLeadsByCompany(String company) {

        return leadRepository.findByCompany(company);
    }
    
    @Override
    public List<Lead> getLeadsByStatus(LeadStatus status) {

        return leadRepository.findByStatus(status);
    }
    
    @Override
    public List<Lead> getLeadsByAssignedTo(String assignedTo) {

        return leadRepository.findByAssignedTo(assignedTo);
    }
    
    @Override
    public long getTotalLeads() {
        return leadRepository.count();
    }

    @Override
    public long getTotalLeadsByStatus(LeadStatus status) {
        return leadRepository.countByStatus(status);
    }
}