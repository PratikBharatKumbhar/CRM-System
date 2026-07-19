package com.pratik.crm.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.pratik.crm.entity.Customer;
import com.pratik.crm.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }
    
    @GetMapping("/page")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public Page<Customer> getCustomers(
            @PageableDefault(size = 5) Pageable pageable) {

        return customerService.getCustomers(pageable);
    }

    // Create Customer
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public Customer saveCustomer(@Valid @RequestBody Customer customer) {
        return customerService.saveCustomer(customer);
    }

    // Get All Customers
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    // Get Customer By Id
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public Customer getCustomerById(@PathVariable Long id) {
        return customerService.getCustomerById(id);
    }

    // Update Customer
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public Customer updateCustomer(@PathVariable Long id,
                                   @Valid @RequestBody Customer customer) {

        return customerService.updateCustomer(id, customer);
    }

    // Delete Customer
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String deleteCustomer(@PathVariable Long id) {

        customerService.deleteCustomer(id);

        return "Customer deleted successfully";
    }
}