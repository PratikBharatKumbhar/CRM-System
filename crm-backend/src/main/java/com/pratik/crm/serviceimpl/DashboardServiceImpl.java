package com.pratik.crm.serviceimpl;

import org.springframework.stereotype.Service;

import com.pratik.crm.dto.DashboardResponse;
import com.pratik.crm.entity.LeadStatus;
import com.pratik.crm.repository.CustomerRepository;
import com.pratik.crm.repository.LeadRepository;
import com.pratik.crm.repository.OpportunityRepository;
import com.pratik.crm.repository.TaskRepository;
import com.pratik.crm.repository.UserRepository;
import com.pratik.crm.service.DashboardService;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;
    private final LeadRepository leadRepository;
    private final OpportunityRepository opportunityRepository;
    private final TaskRepository taskRepository;

    public DashboardServiceImpl(
            UserRepository userRepository,
            CustomerRepository customerRepository,
            LeadRepository leadRepository,
            OpportunityRepository opportunityRepository,
            TaskRepository taskRepository) {

        this.userRepository = userRepository;
        this.customerRepository = customerRepository;
        this.leadRepository = leadRepository;
        this.opportunityRepository = opportunityRepository;
        this.taskRepository = taskRepository;
    }

    @Override
    public DashboardResponse getDashboardData() {

        return new DashboardResponse(

                userRepository.count(),

                customerRepository.count(),

                leadRepository.count(),

                opportunityRepository.count(),

                taskRepository.count(),

                taskRepository.countByStatus("PENDING"),

                taskRepository.countByStatus("COMPLETED"),

                leadRepository.countByStatus(LeadStatus.NEW),

                leadRepository.countByStatus(LeadStatus.QUALIFIED),

                leadRepository.countByStatus(LeadStatus.CONTACTED),

                leadRepository.countByStatus(LeadStatus.LOST)
        );
    }
}