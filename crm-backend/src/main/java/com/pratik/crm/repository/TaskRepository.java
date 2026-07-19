package com.pratik.crm.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pratik.crm.entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByStatus(String status);

    List<Task> findByAssignedTo(String assignedTo);

    List<Task> findByPriority(String priority);
    
    long count();

    long countByStatus(String status);
}