	package com.pratik.crm.controller;
	
	import java.util.List;
	
	import org.springframework.data.domain.Page;
	import org.springframework.data.domain.Pageable;
	import org.springframework.web.bind.annotation.*;
	
	import com.pratik.crm.entity.Opportunity;
	import com.pratik.crm.service.OpportunityService;
	import org.springframework.security.access.prepost.PreAuthorize;
	                                                                     
	@RestController
	@RequestMapping("/api/opportunities")
	public class OpportunityController {
	
	    private final OpportunityService opportunityService;
	
	    public OpportunityController(OpportunityService opportunityService) {
	        this.opportunityService = opportunityService;
	    }
	
	    // Create Opportunity
	    @PostMapping
	    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
	    public Opportunity saveOpportunity(@RequestBody Opportunity opportunity) {
	        return opportunityService.saveOpportunity(opportunity);
	    }
	
	    // Get All Opportunities
	    @GetMapping
	    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
	    public List<Opportunity> getAllOpportunities() {
	        return opportunityService.getAllOpportunities();
	    }
	
	    // Get Opportunity By Id
	    @GetMapping("/{id}")
	    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
	    public Opportunity getOpportunityById(@PathVariable Long id) {
	        return opportunityService.getOpportunityById(id);
	    }
	
	    // Update Opportunity
	    @PutMapping("/{id}")
	    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
	    public Opportunity updateOpportunity(@PathVariable Long id,
	                                         @RequestBody Opportunity opportunity) {

	        return opportunityService.updateOpportunity(id, opportunity);
	    }
	
	    // Delete Opportunity
	    @DeleteMapping("/{id}")
	    @PreAuthorize("hasRole('ADMIN')")
	    public String deleteOpportunity(@PathVariable Long id) {

	        opportunityService.deleteOpportunity(id);

	        return "Opportunity deleted successfully";
	    }
	
	    // Search By Email
	    @GetMapping("/email/{email}")
	    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
	    public Opportunity getOpportunityByEmail(@PathVariable String email) {

	        return opportunityService.getOpportunityByEmail(email);
	    }
	
	    // Search By Company
	    @GetMapping("/company/{company}")
	    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
	    public List<Opportunity> getByCompany(@PathVariable String company) {

	        return opportunityService.getByCompany(company);
	    }
	
	    // Search By Stage
	    @GetMapping("/stage/{stage}")
	    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
	    public List<Opportunity> getByStage(@PathVariable String stage) {

	        return opportunityService.getByStage(stage);
	    }
	
	    // Search By Customer Name
	    @GetMapping("/customer/{customerName}")
	    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
	    public List<Opportunity> getByCustomerName(@PathVariable String customerName) {

	        return opportunityService.getByCustomerName(customerName);
	    }
	
	    // Pagination
	    @GetMapping("/page")
	    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
	    public Page<Opportunity> getOpportunities(Pageable pageable) {

	        return opportunityService.getOpportunities(pageable);
	    }
	}