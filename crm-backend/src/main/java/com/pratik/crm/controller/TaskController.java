package com.pratik.crm.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.pratik.crm.entity.Task;
import com.pratik.crm.service.TaskService;
import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // Create Task
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public Task saveTask(@RequestBody Task task) {
        return taskService.saveTask(task);
    }

    // Get All Tasks
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public List<Task> getAllTasks() {
        return taskService.getAllTasks();
    }

    // Get Task By Id
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public Task getTaskById(@PathVariable Long id) {
        return taskService.getTaskById(id);
    }

    // Update Task
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public Task updateTask(@PathVariable Long id,
                           @RequestBody Task task) {

        return taskService.updateTask(id, task);
    }

    // Delete Task
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String deleteTask(@PathVariable Long id) {

        taskService.deleteTask(id);

        return "Task deleted successfully";
    }

    // Search By Status
    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public List<Task> getTasksByStatus(@PathVariable String status) {

        return taskService.getTasksByStatus(status);
    }

    // Search By Assigned User
    @GetMapping("/assigned/{assignedTo}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public List<Task> getTasksByAssignedTo(@PathVariable String assignedTo) {

        return taskService.getTasksByAssignedTo(assignedTo);
    }

    // Search By Priority
    @GetMapping("/priority/{priority}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','SALES_EXECUTIVE')")
    public List<Task> getTasksByPriority(@PathVariable String priority) {

        return taskService.getTasksByPriority(priority);
    }
}