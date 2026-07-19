package com.pratik.crm.serviceimpl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.pratik.crm.entity.Task;
import com.pratik.crm.exception.ResourceNotFoundException;
import com.pratik.crm.repository.TaskRepository;
import com.pratik.crm.service.TaskService;

@Service
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Override
    public Task saveTask(Task task) {
        return taskRepository.save(task);
    }

    @Override
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    @Override
    public Task getTaskById(Long id) {
        return taskRepository.findById(id)
        		.orElseThrow(() ->
                new ResourceNotFoundException("Task not found with id: " + id));
    }

    @Override
    public Task updateTask(Long id, Task task) {

        Task existing = getTaskById(id);

        existing.setTitle(task.getTitle());
        existing.setDescription(task.getDescription());
        existing.setAssignedTo(task.getAssignedTo());
        existing.setDueDate(task.getDueDate());
        existing.setStatus(task.getStatus());
        existing.setPriority(task.getPriority());
        existing.setActive(task.getActive());

        return taskRepository.save(existing);
    }

    @Override
    public void deleteTask(Long id) {

        Task task = getTaskById(id);

        taskRepository.delete(task);
    }

    @Override
    public List<Task> getTasksByStatus(String status) {
        return taskRepository.findByStatus(status);
    }

    @Override
    public List<Task> getTasksByAssignedTo(String assignedTo) {
        return taskRepository.findByAssignedTo(assignedTo);
    }

    @Override
    public List<Task> getTasksByPriority(String priority) {
        return taskRepository.findByPriority(priority);
    }
}