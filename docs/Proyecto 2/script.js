class Task {
    constructor(id, title, description, category, priority, dueDate, completed = false, createdAt = new Date().toISOString()) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.priority = priority;
        this.dueDate = dueDate || '';
        this.completed = completed;
        this.createdAt = createdAt;
    }

    // Check if task is overdue
    isOverdue() {
        if (!this.dueDate || this.completed) return false;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const due = new Date(this.dueDate + 'T00:00:00');

        return due < today;
    }

    // Get days until due
    getDaysUntilDue() {
        if (!this.dueDate) return null;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const due = new Date(this.dueDate + 'T00:00:00');

        return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    }
}


class TaskManager {

    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.currentSort = 'dueDate';
        this.searchQuery = '';

        this.initializeEventListeners();
        this.renderTasks();
    }


    // Load tasks from localStorage
    loadTasks() {
        try {
            const savedTasks = localStorage.getItem('tasks');

            if (!savedTasks) return [];

            return JSON.parse(savedTasks).map(taskData =>
                new Task(
                    taskData.id,
                    taskData.title,
                    taskData.description,
                    taskData.category,
                    taskData.priority,
                    taskData.dueDate,
                    taskData.completed,
                    taskData.createdAt
                )
            );

        } catch (error) {
            console.error('Error loading tasks:', error);
            return [];
        }
    }


    // Save tasks to localStorage
    saveTasks() {
        try {
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
            this.showNotification('Could not save tasks!', 'error');
        }
    }


    // Add a new task
    addTask(taskData) {
        const task = new Task(
            Date.now().toString(),
            taskData.title,
            taskData.description,
            taskData.category,
            taskData.priority,
            taskData.dueDate
        );

        this.tasks.push(task);

        this.saveTasks();
        this.renderTasks();

        this.showNotification('Task added successfully!', 'success');
    }


    // Update an existing task
    updateTask(id, updates) {
        const task = this.tasks.find(task => task.id === id);

        if (task) {
            Object.assign(task, updates);

            this.saveTasks();
            this.renderTasks();

            this.showNotification('Task updated successfully!', 'success');
        }
    }


    // Delete a task
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);

        this.saveTasks();
        this.renderTasks();

        this.showNotification('Task deleted successfully!', 'info');
    }


    // Confirm task deletion
    confirmDeleteTask(id) {
        const confirmed = confirm('Are you sure you want to delete this task?');

        if (confirmed) {
            this.deleteTask(id);
        }
    }


    // Toggle task completion
    toggleTask(id) {
        const task = this.tasks.find(task => task.id === id);

        if (task) {
            task.completed = !task.completed;

            this.saveTasks();
            this.renderTasks();

            this.showNotification(
                task.completed ? 'Task completed!' : 'Task marked as active!',
                'success'
            );
        }
    }


    // Edit an existing task
    editTask(id) {
        const task = this.tasks.find(task => task.id === id);

        if (!task) return;

        const title = prompt('Task title:', task.title);
        if (title === null) return;

        if (!title.trim()) {
            alert('Task title cannot be empty.');
            return;
        }

        const description = prompt('Task description:', task.description);
        if (description === null) return;

        const category = prompt('Task category:', task.category);
        if (category === null) return;

        const priority = prompt(
            'Priority (low, medium, high):',
            task.priority
        );

        if (priority === null) return;

        if (!['low', 'medium', 'high'].includes(priority.toLowerCase())) {
            alert('Priority must be low, medium, or high.');
            return;
        }

        const dueDate = prompt(
            'Due date (YYYY-MM-DD), leave empty for no deadline:',
            task.dueDate
        );

        if (dueDate === null) return;

        if (dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
            alert('Please enter the date in YYYY-MM-DD format.');
            return;
        }

        this.updateTask(id, {
            title: title.trim(),
            description: description.trim(),
            category: category.trim(),
            priority: priority.toLowerCase(),
            dueDate: dueDate.trim()
        });
    }


    // Filter tasks
    filterTasks(filter) {
        this.currentFilter = filter;
        this.renderTasks();
    }


    // Search tasks
    searchTasks(query) {
        this.searchQuery = query.trim().toLowerCase();
        this.renderTasks();
    }


    // Get filtered and sorted tasks
    getFilteredTasks() {
        let filteredTasks = [...this.tasks];

        // Apply status filter
        switch (this.currentFilter) {

            case 'active':
                filteredTasks = filteredTasks.filter(task => !task.completed);
                break;

            case 'completed':
                filteredTasks = filteredTasks.filter(task => task.completed);
                break;

            case 'overdue':
                filteredTasks = filteredTasks.filter(task => task.isOverdue());
                break;
        }

        // Apply search
        if (this.searchQuery) {
            filteredTasks = filteredTasks.filter(task =>
                task.title.toLowerCase().includes(this.searchQuery) ||
                task.description.toLowerCase().includes(this.searchQuery) ||
                task.category.toLowerCase().includes(this.searchQuery)
            );
        }

        // Apply sorting
        filteredTasks.sort((a, b) => {

            switch (this.currentSort) {

                case 'dueDate':
                    if (!a.dueDate && !b.dueDate) return 0;
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;

                    return a.dueDate.localeCompare(b.dueDate);

                case 'priority':
                    const priorityOrder = {
                        high: 3,
                        medium: 2,
                        low: 1
                    };

                    return priorityOrder[b.priority] - priorityOrder[a.priority];

                case 'created':
                    return new Date(b.createdAt) - new Date(a.createdAt);

                default:
                    return 0;
            }
        });

        return filteredTasks;
    }


    // Render all tasks
    renderTasks() {
        const taskList = document.getElementById('task-list');

        const filteredTasks = this.getFilteredTasks();

        taskList.innerHTML = '';

        if (filteredTasks.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';

            const heading = document.createElement('h3');
            heading.textContent = 'No tasks found';

            const paragraph = document.createElement('p');
            paragraph.textContent = 'Add a new task to get started!';

            emptyState.append(heading, paragraph);
            taskList.appendChild(emptyState);

            this.updateTaskStats();
            return;
        }

        filteredTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            taskList.appendChild(taskElement);
        });

        this.updateTaskStats();
    }


    // Create individual task element
    createTaskElement(task) {
        const taskEl = document.createElement('div');

        taskEl.className = `task-item ${
            task.completed ? 'completed' : ''
        } ${task.isOverdue() ? 'overdue' : ''}`;

        taskEl.dataset.taskId = task.id;

        // Task content
        const content = document.createElement('div');
        content.className = 'task-content';

        // Header
        const header = document.createElement('div');
        header.className = 'task-header';

        // Checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;

        // Title
        const title = document.createElement('h3');
        title.className = 'task-title';
        title.textContent = task.title;

        // Priority
        const priority = document.createElement('span');
        priority.className = `task-priority priority-${task.priority}`;
        priority.textContent = task.priority.toUpperCase();

        header.append(checkbox, title, priority);

        // Description
        const description = document.createElement('p');
        description.className = 'task-description';
        description.textContent = task.description;

        // Metadata
        const meta = document.createElement('div');
        meta.className = 'task-meta';

        const category = document.createElement('span');
        category.className = 'task-category';
        category.textContent = task.category;

        meta.appendChild(category);

        // Due date
        if (task.dueDate) {
            const dueDate = document.createElement('span');
            dueDate.className = 'due-date';

            const daysUntilDue = task.getDaysUntilDue();

            if (task.isOverdue()) {
                dueDate.textContent = 'Overdue';
                dueDate.classList.add('overdue');
            } else if (daysUntilDue === 0) {
                dueDate.textContent = 'Due today';
            } else if (daysUntilDue === 1) {
                dueDate.textContent = '1 day left';
            } else {
                dueDate.textContent = `${daysUntilDue} days left`;
            }

            meta.appendChild(dueDate);
        }

        content.append(header, description, meta);

        // Action buttons
        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const editButton = document.createElement('button');
        editButton.className = 'btn btn-sm btn-secondary edit-task';
        editButton.textContent = 'Edit';
        editButton.type = 'button';

        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-sm btn-danger delete-task';
        deleteButton.textContent = 'Delete';
        deleteButton.type = 'button';

        actions.append(editButton, deleteButton);

        taskEl.append(content, actions);

        return taskEl;
    }


    // Update task statistics
    updateTaskStats() {
        const totalTasks = this.tasks.length;

        const completedTasks = this.tasks.filter(
            task => task.completed
        ).length;

        const overdueTasks = this.tasks.filter(
            task => task.isOverdue()
        ).length;

        document.getElementById('total-tasks').textContent = totalTasks;

        document.getElementById('completed-tasks').textContent =
            completedTasks;

        document.getElementById('overdue-tasks').textContent =
            overdueTasks;
    }


    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');

        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');

            setTimeout(() => {
                notification.remove();
            }, 300);

        }, 3000);
    }


    // Handle task form submission
    handleTaskSubmission(form) {
        const formData = new FormData(form);

        const taskData = {
            title: formData.get('title').trim(),
            description: formData.get('description').trim(),
            category: formData.get('category'),
            priority: formData.get('priority'),
            dueDate: formData.get('dueDate')
        };

        if (!taskData.title) {
            alert('Please enter a task title.');
            return;
        }

        this.addTask(taskData);

        form.reset();
    }


    // Initialize all event listeners
    initializeEventListeners() {

        // Task form
        document.getElementById('task-form').addEventListener('submit', e => {
            e.preventDefault();
            this.handleTaskSubmission(e.target);
        });


        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {

            btn.addEventListener('click', e => {

                document.querySelectorAll('.filter-btn').forEach(button => {
                    button.classList.remove('active');
                });

                e.currentTarget.classList.add('active');

                this.filterTasks(e.currentTarget.dataset.filter);
            });
        });


        // Sort dropdown
        document.getElementById('sort-select').addEventListener('change', e => {
            this.currentSort = e.target.value;
            this.renderTasks();
        });


        // Search input
        document.getElementById('search-input').addEventListener('input', e => {
            this.searchTasks(e.target.value);
        });


        // Task list checkbox events
        document.getElementById('task-list').addEventListener('change', e => {

            if (e.target.classList.contains('task-checkbox')) {
                const taskItem = e.target.closest('.task-item');

                if (taskItem) {
                    this.toggleTask(taskItem.dataset.taskId);
                }
            }
        });


        // Task list button events
        document.getElementById('task-list').addEventListener('click', e => {

            const taskItem = e.target.closest('.task-item');

            if (!taskItem) return;

            const taskId = taskItem.dataset.taskId;

            if (e.target.closest('.edit-task')) {
                this.editTask(taskId);
            }

            if (e.target.closest('.delete-task')) {
                this.confirmDeleteTask(taskId);
            }
        });
    }
}


// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {

    const taskManager = new TaskManager();

    // Make globally accessible
    window.taskManager = taskManager;

    console.log('Task Manager initialized successfully!');
});