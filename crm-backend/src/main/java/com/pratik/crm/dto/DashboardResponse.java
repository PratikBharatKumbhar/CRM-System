package com.pratik.crm.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {

    private long totalUsers;

    private long totalCustomers;

    private long totalLeads;

    private long totalOpportunities;

    private long totalTasks;

    private long pendingTasks;

    private long completedTasks;

    private long newLeads;

    private long qualifiedLeads;

    private long contactedLeads;

    private long lostLeads;
}