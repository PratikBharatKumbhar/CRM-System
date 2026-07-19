package com.pratik.crm.service;

import java.util.List;

import com.pratik.crm.entity.Task;

public interface TaskService {

    Task saveTask(Task task);

    List<Task> getAllTasks();

    Task getTaskById(Long id);

    Task updateTask(Long id, Task task);

    void deleteTask(Long id);

    List<Task> getTasksByStatus(String status);

    List<Task> getTasksByAssignedTo(String assignedTo);

    List<Task> getTasksByPriority(String priority);
}