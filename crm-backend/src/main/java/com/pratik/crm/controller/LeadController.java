package com.pratik.crm.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.pratik.crm.entity.Lead;
import com.pratik.crm.service.LeadService;
import com.pratik.crm.entity.LeadStatus;
import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/leads")
public class LeadController {

    private final LeadService leadService;

    public LeadController(LeadService leadService) {
        this.leadService = leadService;
    }

    // Create Lead
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public Lead saveLead(@RequestBody Lead lead) {
        return leadService.saveLead(lead);
    }

    // Get All Leads
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public List<Lead> getAllLeads() {
        return leadService.getAllLeads();
    }

    // Get Lead By Id
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public Lead getLeadById(@PathVariable Long id) {
        return leadService.getLeadById(id);
    }
    
    //extra
    @GetMapping("/email/{email}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public Lead getLeadByEmail(@PathVariable String email) {

        return leadService.getLeadByEmail(email);
    }

    // Update Lead
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public Lead updateLead(@PathVariable Long id,
                           @RequestBody Lead lead) {

        return leadService.updateLead(id, lead);
    }

    // Delete Lead
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String deleteLead(@PathVariable Long id) {

        leadService.deleteLead(id);

        return "Lead deleted successfully";
    }
    
    @GetMapping("/company/{company}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public List<Lead> getLeadsByCompany(@PathVariable String company) {

        return leadService.getLeadsByCompany(company);
    }
    
    @GetMapping("/count")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public long getTotalLeads() {
        return leadService.getTotalLeads();
    }

    @GetMapping("/count/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public long getTotalLeadsByStatus(@PathVariable LeadStatus status) {
        return leadService.getTotalLeadsByStatus(status);
    }
    
    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public List<Lead> getLeadsByStatus(@PathVariable LeadStatus status) {

        return leadService.getLeadsByStatus(status);
    }
    
    @GetMapping("/assigned/{assignedTo}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public List<Lead> getLeadsByAssignedTo(@PathVariable String assignedTo) {

        return leadService.getLeadsByAssignedTo(assignedTo);
    }
}