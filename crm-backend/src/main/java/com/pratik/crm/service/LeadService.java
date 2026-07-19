package com.pratik.crm.service;

import java.util.List;

import com.pratik.crm.entity.Lead;
import com.pratik.crm.entity.LeadStatus;

public interface LeadService {

    Lead saveLead(Lead lead);

    List<Lead> getAllLeads();

    Lead getLeadById(Long id);
    
    Lead getLeadByEmail(String email);  //extra
    
    List<Lead> getLeadsByCompany(String company);
    
    List<Lead> getLeadsByStatus(LeadStatus status);
    
    List<Lead> getLeadsByAssignedTo(String assignedTo);
    
    long getTotalLeads();

    long getTotalLeadsByStatus(LeadStatus status);

    Lead updateLead(Long id, Lead lead);

    void deleteLead(Long id);

}