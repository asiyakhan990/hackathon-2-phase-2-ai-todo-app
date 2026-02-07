'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/lib/api';
import { Task } from '@/lib/types';
import { TaskCard } from '@/components/ui/TaskCard';
import { Button } from '@/components/ui/Button';
import { AddTaskModal } from '@/components/ui/AddTaskModal';
import { EditTaskModal } from '@/components/ui/EditTaskModal';
import { Toast } from '@/components/ui/Toast';

export default function DashboardPage() {
  const { user, logout, isAuthenticated, isLoading: authIsLoading } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [appIsLoading, setAppIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authIsLoading) {
      if (!isAuthenticated) {
        router.push('/login');
      } else {
        // Only set app loading to false after auth is confirmed
        setAppIsLoading(false);
      }
    }
  }, [isAuthenticated, authIsLoading, router]);

  // Load tasks when the component mounts (only if authenticated)
  useEffect(() => {
    if (isAuthenticated && !authIsLoading) {
      const fetchTasks = async () => {
        try {
          const response = await apiClient.getTasks();
          if (response?.data) {
            setTasks(response.data as Task[]);
          }
        } catch (error) {
          console.error('Failed to fetch tasks:', error);
          showToastMessage('Failed to load tasks', 'error');
        } finally {
          // Don't set appIsLoading to false here as it's controlled by auth state
        }
      };

      fetchTasks();
    }
  }, [isAuthenticated, authIsLoading]); // Only run when auth state is settled

  const showToastMessage = (message: string, type: 'success' | 'error') => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
  };

  const handleAddTask = async (title: string, description?: string) => {
    try {
      const response = await apiClient.createTask({ title, description });
      if (response?.data) {
        setTasks([response.data as Task, ...tasks]);
        setShowAddModal(false);
        showToastMessage('Task added successfully!', 'success');
      }
    } catch (error) {
      console.error('Failed to add task:', error);
      showToastMessage('Failed to add task', 'error');
    }
  };

  const handleUpdateTask = async (id: string, title: string, description?: string) => {
    try {
      const response = await apiClient.updateTask(id, { title, description });
      if (response?.data) {
        setTasks(tasks.map(task =>
          task.id === id ? { ...response.data as Task } : task
        ));
        setShowEditModal(false);
        setSelectedTask(null);
        showToastMessage('Task updated successfully!', 'success');
      }
    } catch (error) {
      console.error('Failed to update task:', error);
      showToastMessage('Failed to update task', 'error');
    }
  };

  const handleToggleComplete = async (id: string, completed: boolean) => {
    try {
      const response = await apiClient.toggleComplete(id, completed);
      if (response?.data) {
        setTasks(tasks.map(task =>
          task.id === id ? { ...response.data as Task } : task
        ));
        showToastMessage(`Task marked as ${completed ? 'complete' : 'incomplete'}!`, 'success');
      }
    } catch (error) {
      console.error('Failed to update task:', error);
      showToastMessage('Failed to update task status', 'error');
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await apiClient.deleteTask(id);
      setTasks(tasks.filter(task => task.id !== id));
      showToastMessage('Task deleted successfully!', 'success');
    } catch (error) {
      console.error('Failed to delete task:', error);
      showToastMessage('Failed to delete task', 'error');
    }
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setShowEditModal(true);
  };

  if (appIsLoading || authIsLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
        <div className="animate-pulse flex flex-col space-y-4 w-full max-w-4xl">
          <div className="h-8 bg-slate-200 rounded w-1/3"></div>
          <div className="h-32 bg-slate-200 rounded w-full"></div>
          <div className="h-32 bg-slate-200 rounded w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-600">Welcome, {user?.name}</p>
        </div>
        <Button
          variant="secondary"
          onClick={logout}
          className="flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
          </svg>
          Logout
        </Button>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-slate-700">Your Tasks</h2>
        <Button
          variant="primary"
          onClick={() => setShowAddModal(true)}
          className="flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Task
        </Button>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-slate-700 mb-2">No tasks yet</h3>
          <p className="text-slate-500 mb-6">Get started by creating your first task</p>
          <Button
            variant="primary"
            onClick={() => setShowAddModal(true)}
            size="lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Create Your First Task
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      )}

      {showAddModal && (
        <AddTaskModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onSave={handleAddTask}
        />
      )}

      {showEditModal && selectedTask && (
        <EditTaskModal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setSelectedTask(null);
          }}
          task={selectedTask}
          onSave={handleUpdateTask}
        />
      )}

      {showToast && (
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
}